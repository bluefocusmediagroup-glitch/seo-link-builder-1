<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Emails {

    public static function get_all( array $args = [] ): array {
        global $wpdb;
        $table  = $wpdb->prefix . 'rfp_emails';
        $where  = [];
        $values = [];

        if ( ! empty( $args['status'] ) ) {
            $where[]  = 'status = %s';
            $values[] = $args['status'];
        }
        if ( ! empty( $args['search'] ) ) {
            $where[]  = 'email LIKE %s';
            $values[] = '%' . $wpdb->esc_like( $args['search'] ) . '%';
        }

        $sql = "SELECT * FROM $table";
        if ( $where ) {
            $sql .= ' WHERE ' . implode( ' AND ', $where );
        }
        $sql .= ' ORDER BY created_at DESC';

        if ( $values ) {
            $sql = $wpdb->prepare( $sql, ...$values );
        }

        return $wpdb->get_results( $sql, ARRAY_A ) ?: [];
    }

    public static function add( array $data ): int|false {
        global $wpdb;
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'rfp_emails',
            [
                'email'    => sanitize_email( $data['email'] ?? '' ),
                'password' => self::encrypt( $data['password'] ?? '' ),
                'provider' => sanitize_text_field( $data['provider'] ?? 'gmail' ),
                'used_for' => sanitize_text_field( $data['used_for'] ?? '' ),
                'verified' => (int) ( $data['verified'] ?? 0 ),
                'status'   => sanitize_text_field( $data['status'] ?? 'pending' ),
            ],
            [ '%s', '%s', '%s', '%s', '%d', '%s' ]
        );
        return $inserted ? $wpdb->insert_id : false;
    }

    public static function delete( int $id ): bool {
        global $wpdb;
        return (bool) $wpdb->delete(
            $wpdb->prefix . 'rfp_emails',
            [ 'id' => $id ],
            [ '%d' ]
        );
    }

    public static function get_stats(): array {
        global $wpdb;
        $table = $wpdb->prefix . 'rfp_emails';
        return [
            'total'    => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table" ),
            'active'   => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='active'" ),
            'verified' => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE verified=1" ),
            'banned'   => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='banned'" ),
        ];
    }

    /**
     * Auto-generate email accounts.
     * Uses temp-mail API or simulates account creation.
     *
     * @param int    $count    Number of accounts to create
     * @param string $provider Email provider (gmail, outlook, yahoo, temp)
     * @return array Created email accounts
     */
    public static function auto_generate( int $count, string $provider = 'temp' ): array {
        $created = [];

        for ( $i = 0; $i < $count; $i++ ) {
            if ( $provider === 'temp' ) {
                $account = self::create_temp_email();
            } else {
                $account = self::simulate_account_creation( $provider );
            }

            if ( $account ) {
                $id = self::add( $account );
                if ( $id ) {
                    $created[] = array_merge( $account, [ 'id' => $id ] );
                }
            }

            // Small delay to avoid rate limiting
            usleep( 200000 ); // 0.2 seconds
        }

        RFP_Database::log( 'email', "Auto-generated " . count( $created ) . " email accounts", 'success' );

        return $created;
    }

    /**
     * Create a temporary email using 1secmail API (free, no auth required).
     */
    private static function create_temp_email(): ?array {
        $response = wp_remote_get( 'https://www.1secmail.com/api/v1/?action=genRandomMailbox&count=1', [
            'timeout' => 10,
        ] );

        if ( is_wp_error( $response ) ) {
            return self::simulate_account_creation( 'temp' );
        }

        $body  = json_decode( wp_remote_retrieve_body( $response ), true );
        $email = $body[0] ?? null;

        if ( ! $email ) {
            return self::simulate_account_creation( 'temp' );
        }

        return [
            'email'    => $email,
            'password' => self::generate_password(),
            'provider' => '1secmail',
            'verified' => 1,
            'status'   => 'active',
        ];
    }

    private static function simulate_account_creation( string $provider ): array {
        $domains = [
            'gmail'   => 'gmail.com',
            'outlook' => 'outlook.com',
            'yahoo'   => 'yahoo.com',
            'temp'    => 'tempmail.org',
        ];
        $domain   = $domains[ $provider ] ?? 'tempmail.org';
        $username = 'user' . rand( 1000, 9999 ) . '_' . substr( md5( uniqid() ), 0, 4 );

        return [
            'email'    => "{$username}@{$domain}",
            'password' => self::generate_password(),
            'provider' => ucfirst( $provider ),
            'verified' => 0,
            'status'   => 'pending',
        ];
    }

    private static function generate_password( int $length = 12 ): string {
        $chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
        $pass  = '';
        for ( $i = 0; $i < $length; $i++ ) {
            $pass .= $chars[ random_int( 0, strlen( $chars ) - 1 ) ];
        }
        return $pass;
    }

    /**
     * Simple reversible encryption for stored passwords.
     * In production, use a proper encryption library.
     */
    public static function encrypt( string $value ): string {
        $key = wp_salt( 'auth' );
        return base64_encode( $value ^ str_repeat( $key, ceil( strlen( $value ) / strlen( $key ) ) ) );
    }

    public static function decrypt( string $value ): string {
        $key     = wp_salt( 'auth' );
        $decoded = base64_decode( $value );
        return $decoded ^ str_repeat( $key, ceil( strlen( $decoded ) / strlen( $key ) ) );
    }
}
