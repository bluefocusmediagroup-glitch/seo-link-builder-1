<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_REST_API {

    const NAMESPACE = 'rankflow-pro/v1';

    public static function init() {
        add_action( 'rest_api_init', [ __CLASS__, 'register_routes' ] );
    }

    public static function register_routes() {
        $ns = self::NAMESPACE;

        // Campaigns
        register_rest_route( $ns, '/campaigns',        [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_campaigns' ],    'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/campaigns',        [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'create_campaign' ],  'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/campaigns/(?P<id>\d+)', [ 'methods' => 'DELETE', 'callback' => [ __CLASS__, 'delete_campaign' ], 'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/campaigns/(?P<id>\d+)/status', [ 'methods' => 'POST', 'callback' => [ __CLASS__, 'update_campaign_status' ], 'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Backlinks
        register_rest_route( $ns, '/backlinks',        [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_backlinks' ],    'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/backlinks',        [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'add_backlink' ],     'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/backlinks/check-index', [ 'methods' => 'POST', 'callback' => [ __CLASS__, 'check_index' ],  'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Sites
        register_rest_route( $ns, '/sites',            [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_sites' ],        'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/sites/scrape',     [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'scrape_sites' ],     'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/sites/(?P<id>\d+)', [ 'methods' => 'DELETE', 'callback' => [ __CLASS__, 'delete_site' ],    'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Blog
        register_rest_route( $ns, '/blog/generate',   [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'generate_blog' ],    'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/blog/posts',      [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_blog_posts' ],   'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/blog/post',       [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'post_blog' ],        'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Schedules
        register_rest_route( $ns, '/schedules',       [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_schedules' ],    'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/schedules',       [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'create_schedule' ],  'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/schedules/(?P<id>\d+)', [ 'methods' => 'DELETE', 'callback' => [ __CLASS__, 'delete_schedule' ], 'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Emails
        register_rest_route( $ns, '/emails',          [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_emails' ],       'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/emails/generate', [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'generate_emails' ],  'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/emails/(?P<id>\d+)', [ 'methods' => 'DELETE', 'callback' => [ __CLASS__, 'delete_email' ],  'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Stats / Dashboard
        register_rest_route( $ns, '/stats',           [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_stats' ],        'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/activity',        [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_activity' ],     'permission_callback' => [ __CLASS__, 'check_permission' ] ] );

        // Settings
        register_rest_route( $ns, '/settings',        [ 'methods' => 'GET',    'callback' => [ __CLASS__, 'get_settings' ],     'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
        register_rest_route( $ns, '/settings',        [ 'methods' => 'POST',   'callback' => [ __CLASS__, 'save_settings' ],    'permission_callback' => [ __CLASS__, 'check_permission' ] ] );
    }

    public static function check_permission(): bool {
        return current_user_can( 'manage_options' );
    }

    // --- Campaigns ---
    public static function get_campaigns( WP_REST_Request $req ): WP_REST_Response {
        return new WP_REST_Response( RFP_Campaigns::get_all(), 200 );
    }

    public static function create_campaign( WP_REST_Request $req ): WP_REST_Response {
        $id = RFP_Campaigns::create( $req->get_json_params() );
        return $id
            ? new WP_REST_Response( [ 'id' => $id ], 201 )
            : new WP_REST_Response( [ 'error' => 'Failed to create campaign' ], 500 );
    }

    public static function delete_campaign( WP_REST_Request $req ): WP_REST_Response {
        RFP_Campaigns::delete( (int) $req['id'] );
        return new WP_REST_Response( [ 'deleted' => true ], 200 );
    }

    public static function update_campaign_status( WP_REST_Request $req ): WP_REST_Response {
        $params = $req->get_json_params();
        RFP_Campaigns::update_status( (int) $req['id'], $params['status'] ?? 'active' );
        return new WP_REST_Response( [ 'updated' => true ], 200 );
    }

    // --- Backlinks ---
    public static function get_backlinks( WP_REST_Request $req ): WP_REST_Response {
        $args = [
            'status'      => $req->get_param( 'status' ) ?? '',
            'campaign_id' => $req->get_param( 'campaign_id' ) ?? 0,
            'link_type'   => $req->get_param( 'link_type' ) ?? '',
            'search'      => $req->get_param( 'search' ) ?? '',
        ];
        return new WP_REST_Response( RFP_Backlinks::get_all( $args ), 200 );
    }

    public static function add_backlink( WP_REST_Request $req ): WP_REST_Response {
        $id = RFP_Backlinks::add( $req->get_json_params() );
        return $id
            ? new WP_REST_Response( [ 'id' => $id ], 201 )
            : new WP_REST_Response( [ 'error' => 'Failed to add backlink' ], 500 );
    }

    public static function check_index( WP_REST_Request $req ): WP_REST_Response {
        $params = $req->get_json_params();
        $id     = (int) ( $params['id'] ?? 0 );
        $status = RFP_Backlinks::check_index_status( $id );
        return new WP_REST_Response( [ 'status' => $status ], 200 );
    }

    // --- Sites ---
    public static function get_sites( WP_REST_Request $req ): WP_REST_Response {
        $args = [
            'status' => $req->get_param( 'status' ) ?? '',
            'tag'    => $req->get_param( 'tag' ) ?? '',
            'search' => $req->get_param( 'search' ) ?? '',
        ];
        return new WP_REST_Response( RFP_Scraper::get_sites( $args ), 200 );
    }

    public static function scrape_sites( WP_REST_Request $req ): WP_REST_Response {
        $found = RFP_Scraper::scrape_web();
        return new WP_REST_Response( [ 'found' => count( $found ) ], 200 );
    }

    public static function delete_site( WP_REST_Request $req ): WP_REST_Response {
        RFP_Scraper::delete_site( (int) $req['id'] );
        return new WP_REST_Response( [ 'deleted' => true ], 200 );
    }

    // --- Blog ---
    public static function generate_blog( WP_REST_Request $req ): WP_REST_Response {
        $result = RFP_Blog_Generator::generate( $req->get_json_params() );
        return new WP_REST_Response( $result, isset( $result['error'] ) ? 500 : 200 );
    }

    public static function get_blog_posts( WP_REST_Request $req ): WP_REST_Response {
        return new WP_REST_Response( RFP_Blog_Generator::get_posts(), 200 );
    }

    public static function post_blog( WP_REST_Request $req ): WP_REST_Response {
        $params   = $req->get_json_params();
        $post_id  = (int) ( $params['post_id'] ?? 0 );
        $platform = sanitize_text_field( $params['platform'] ?? '' );

        // Save first if content provided
        if ( ! $post_id && ! empty( $params['title'] ) ) {
            $post_id = RFP_Blog_Generator::save_post( $params );
        }

        $success = $post_id ? RFP_Blog_Generator::post_to_platform( $post_id, $platform ) : false;
        return new WP_REST_Response( [ 'success' => $success ], $success ? 200 : 500 );
    }

    // --- Schedules ---
    public static function get_schedules( WP_REST_Request $req ): WP_REST_Response {
        return new WP_REST_Response( RFP_Scheduler::get_all(), 200 );
    }

    public static function create_schedule( WP_REST_Request $req ): WP_REST_Response {
        $id = RFP_Scheduler::create( $req->get_json_params() );
        return $id
            ? new WP_REST_Response( [ 'id' => $id ], 201 )
            : new WP_REST_Response( [ 'error' => 'Failed to create schedule' ], 500 );
    }

    public static function delete_schedule( WP_REST_Request $req ): WP_REST_Response {
        RFP_Scheduler::delete( (int) $req['id'] );
        return new WP_REST_Response( [ 'deleted' => true ], 200 );
    }

    // --- Emails ---
    public static function get_emails( WP_REST_Request $req ): WP_REST_Response {
        $args = [
            'status' => $req->get_param( 'status' ) ?? '',
            'search' => $req->get_param( 'search' ) ?? '',
        ];
        $emails = RFP_Emails::get_all( $args );
        // Decrypt passwords for display
        foreach ( $emails as &$email ) {
            $email['password'] = RFP_Emails::decrypt( $email['password'] );
        }
        return new WP_REST_Response( $emails, 200 );
    }

    public static function generate_emails( WP_REST_Request $req ): WP_REST_Response {
        $params   = $req->get_json_params();
        $count    = (int) ( $params['count'] ?? 5 );
        $provider = sanitize_text_field( $params['provider'] ?? 'temp' );
        $created  = RFP_Emails::auto_generate( $count, $provider );
        return new WP_REST_Response( [ 'created' => count( $created ), 'accounts' => $created ], 200 );
    }

    public static function delete_email( WP_REST_Request $req ): WP_REST_Response {
        RFP_Emails::delete( (int) $req['id'] );
        return new WP_REST_Response( [ 'deleted' => true ], 200 );
    }

    // --- Stats ---
    public static function get_stats( WP_REST_Request $req ): WP_REST_Response {
        return new WP_REST_Response( [
            'campaigns' => RFP_Campaigns::get_stats(),
            'backlinks' => RFP_Backlinks::get_stats(),
            'sites'     => RFP_Scraper::get_stats(),
            'emails'    => RFP_Emails::get_stats(),
            'scheduler' => RFP_Scheduler::get_stats(),
        ], 200 );
    }

    public static function get_activity( WP_REST_Request $req ): WP_REST_Response {
        global $wpdb;
        $limit    = (int) ( $req->get_param( 'limit' ) ?? 20 );
        $activity = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT * FROM {$wpdb->prefix}rfp_activity ORDER BY created_at DESC LIMIT %d",
                $limit
            ),
            ARRAY_A
        );
        return new WP_REST_Response( $activity ?: [], 200 );
    }

    // --- Settings ---
    public static function get_settings( WP_REST_Request $req ): WP_REST_Response {
        $settings = get_option( 'rfp_settings', [] );
        // Mask API keys
        foreach ( [ 'openai_key', 'captcha_key', 'anticaptcha_key' ] as $key ) {
            if ( ! empty( $settings[ $key ] ) ) {
                $settings[ $key ] = substr( $settings[ $key ], 0, 8 ) . str_repeat( '*', 12 );
            }
        }
        return new WP_REST_Response( $settings, 200 );
    }

    public static function save_settings( WP_REST_Request $req ): WP_REST_Response {
        $params   = $req->get_json_params();
        $current  = get_option( 'rfp_settings', [] );

        $allowed = [
            'max_daily_links', 'velocity_warning', 'manual_approval', 'drip_feed',
            'auto_retry', 'retry_attempts', 'captcha_service', 'proxy_mode',
            'email_notifications', 'desktop_notifications', 'notify_on_error', 'notify_on_complete',
        ];

        foreach ( $allowed as $key ) {
            if ( isset( $params[ $key ] ) ) {
                $current[ $key ] = $params[ $key ];
            }
        }

        // Only update API keys if they don't contain asterisks (i.e., user actually changed them)
        foreach ( [ 'openai_key', 'captcha_key', 'anticaptcha_key' ] as $key ) {
            if ( isset( $params[ $key ] ) && strpos( $params[ $key ], '*' ) === false ) {
                $current[ $key ] = sanitize_text_field( $params[ $key ] );
            }
        }

        update_option( 'rfp_settings', $current );
        return new WP_REST_Response( [ 'saved' => true ], 200 );
    }
}
