<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Captcha {

    /**
     * Solve a captcha using the configured service.
     *
     * @param string $type    'image', 'recaptcha_v2', 'recaptcha_v3', 'hcaptcha'
     * @param array  $params  Service-specific parameters
     * @return string|false   Solution string or false on failure
     */
    public static function solve( string $type, array $params = [] ): string|false {
        $settings = get_option( 'rfp_settings', [] );
        $service  = $settings['captcha_service'] ?? '2captcha';

        switch ( $service ) {
            case '2captcha':
                return self::solve_2captcha( $type, $params, $settings['captcha_key'] ?? '' );
            case 'anticaptcha':
                return self::solve_anticaptcha( $type, $params, $settings['anticaptcha_key'] ?? '' );
            default:
                return false;
        }
    }

    /**
     * Solve via 2Captcha API.
     */
    private static function solve_2captcha( string $type, array $params, string $api_key ): string|false {
        if ( empty( $api_key ) ) return false;

        $submit_url = 'https://2captcha.com/in.php';
        $result_url = 'https://2captcha.com/res.php';

        $body = [ 'key' => $api_key, 'json' => 1 ];

        switch ( $type ) {
            case 'image':
                $body['method'] = 'base64';
                $body['body']   = $params['image_base64'] ?? '';
                break;
            case 'recaptcha_v2':
                $body['method']   = 'userrecaptcha';
                $body['googlekey'] = $params['site_key'] ?? '';
                $body['pageurl']  = $params['page_url'] ?? '';
                break;
            case 'hcaptcha':
                $body['method']  = 'hcaptcha';
                $body['sitekey'] = $params['site_key'] ?? '';
                $body['pageurl'] = $params['page_url'] ?? '';
                break;
            default:
                return false;
        }

        // Submit captcha
        $response = wp_remote_post( $submit_url, [
            'timeout' => 15,
            'body'    => $body,
        ] );

        if ( is_wp_error( $response ) ) return false;

        $result = json_decode( wp_remote_retrieve_body( $response ), true );
        if ( empty( $result['request'] ) ) return false;

        $captcha_id = $result['request'];

        // Poll for result (max 120 seconds)
        for ( $i = 0; $i < 24; $i++ ) {
            sleep( 5 );
            $poll = wp_remote_get( "{$result_url}?key={$api_key}&action=get&id={$captcha_id}&json=1", [
                'timeout' => 10,
            ] );

            if ( is_wp_error( $poll ) ) continue;

            $poll_result = json_decode( wp_remote_retrieve_body( $poll ), true );

            if ( $poll_result['status'] === 1 ) {
                RFP_Database::log( 'captcha', "Captcha solved via 2Captcha ({$type})", 'success' );
                return $poll_result['request'];
            }

            if ( $poll_result['request'] !== 'CAPCHA_NOT_READY' ) {
                break; // Error
            }
        }

        RFP_Database::log( 'captcha', "Captcha solve failed via 2Captcha ({$type})", 'error' );
        return false;
    }

    /**
     * Solve via Anti-Captcha API.
     */
    private static function solve_anticaptcha( string $type, array $params, string $api_key ): string|false {
        if ( empty( $api_key ) ) return false;

        $task = [];
        switch ( $type ) {
            case 'image':
                $task = [
                    'type'      => 'ImageToTextTask',
                    'body'      => $params['image_base64'] ?? '',
                    'phrase'    => false,
                    'case'      => false,
                    'numeric'   => 0,
                    'math'      => false,
                    'minLength' => 0,
                    'maxLength' => 0,
                ];
                break;
            case 'recaptcha_v2':
                $task = [
                    'type'       => 'NoCaptchaTaskProxyless',
                    'websiteURL' => $params['page_url'] ?? '',
                    'websiteKey' => $params['site_key'] ?? '',
                ];
                break;
            case 'hcaptcha':
                $task = [
                    'type'       => 'HCaptchaTaskProxyless',
                    'websiteURL' => $params['page_url'] ?? '',
                    'websiteKey' => $params['site_key'] ?? '',
                ];
                break;
            default:
                return false;
        }

        // Create task
        $response = wp_remote_post( 'https://api.anti-captcha.com/createTask', [
            'timeout' => 15,
            'headers' => [ 'Content-Type' => 'application/json' ],
            'body'    => wp_json_encode( [
                'clientKey' => $api_key,
                'task'      => $task,
            ] ),
        ] );

        if ( is_wp_error( $response ) ) return false;

        $result = json_decode( wp_remote_retrieve_body( $response ), true );
        if ( empty( $result['taskId'] ) ) return false;

        $task_id = $result['taskId'];

        // Poll for result
        for ( $i = 0; $i < 24; $i++ ) {
            sleep( 5 );
            $poll = wp_remote_post( 'https://api.anti-captcha.com/getTaskResult', [
                'timeout' => 10,
                'headers' => [ 'Content-Type' => 'application/json' ],
                'body'    => wp_json_encode( [
                    'clientKey' => $api_key,
                    'taskId'    => $task_id,
                ] ),
            ] );

            if ( is_wp_error( $poll ) ) continue;

            $poll_result = json_decode( wp_remote_retrieve_body( $poll ), true );

            if ( $poll_result['status'] === 'ready' ) {
                RFP_Database::log( 'captcha', "Captcha solved via Anti-Captcha ({$type})", 'success' );
                return $poll_result['solution']['gRecaptchaResponse']
                    ?? $poll_result['solution']['text']
                    ?? '';
            }
        }

        return false;
    }

    /**
     * Get balance for a captcha service.
     */
    public static function get_balance( string $service ): float {
        $settings = get_option( 'rfp_settings', [] );

        if ( $service === '2captcha' ) {
            $key      = $settings['captcha_key'] ?? '';
            $response = wp_remote_get( "https://2captcha.com/res.php?key={$key}&action=getbalance&json=1", [ 'timeout' => 10 ] );
            if ( ! is_wp_error( $response ) ) {
                $body = json_decode( wp_remote_retrieve_body( $response ), true );
                return (float) ( $body['request'] ?? 0 );
            }
        }

        if ( $service === 'anticaptcha' ) {
            $key      = $settings['anticaptcha_key'] ?? '';
            $response = wp_remote_post( 'https://api.anti-captcha.com/getBalance', [
                'timeout' => 10,
                'headers' => [ 'Content-Type' => 'application/json' ],
                'body'    => wp_json_encode( [ 'clientKey' => $key ] ),
            ] );
            if ( ! is_wp_error( $response ) ) {
                $body = json_decode( wp_remote_retrieve_body( $response ), true );
                return (float) ( $body['balance'] ?? 0 );
            }
        }

        return 0.0;
    }
}
