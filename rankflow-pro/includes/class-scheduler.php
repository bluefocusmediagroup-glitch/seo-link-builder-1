<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Scheduler {

    public static function init_cron() {
        if ( ! wp_next_scheduled( 'rfp_run_scheduled_tasks' ) ) {
            wp_schedule_event( time(), 'hourly', 'rfp_run_scheduled_tasks' );
        }
        add_action( 'rfp_run_scheduled_tasks', [ __CLASS__, 'run_due_tasks' ] );
    }

    public static function get_all(): array {
        global $wpdb;
        return $wpdb->get_results(
            "SELECT * FROM {$wpdb->prefix}rfp_schedules ORDER BY created_at DESC",
            ARRAY_A
        ) ?: [];
    }

    public static function create( array $data ): int|false {
        global $wpdb;
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'rfp_schedules',
            [
                'name'        => sanitize_text_field( $data['name'] ?? '' ),
                'task_type'   => sanitize_text_field( $data['task_type'] ?? 'backlinks' ),
                'run_time'    => sanitize_text_field( $data['run_time'] ?? '09:00' ),
                'run_days'    => sanitize_text_field( implode( ',', (array) ( $data['run_days'] ?? [] ) ) ),
                'daily_limit' => (int) ( $data['daily_limit'] ?? 50 ),
                'drip_feed'   => (int) ( $data['drip_feed'] ?? 1 ),
                'status'      => 'active',
                'next_run'    => self::calculate_next_run(
                    sanitize_text_field( $data['run_time'] ?? '09:00' ),
                    (array) ( $data['run_days'] ?? [] )
                ),
            ],
            [ '%s', '%s', '%s', '%s', '%d', '%d', '%s', '%s' ]
        );
        return $inserted ? $wpdb->insert_id : false;
    }

    public static function update_status( int $id, string $status ): bool {
        global $wpdb;
        return (bool) $wpdb->update(
            $wpdb->prefix . 'rfp_schedules',
            [ 'status' => sanitize_text_field( $status ) ],
            [ 'id' => $id ],
            [ '%s' ],
            [ '%d' ]
        );
    }

    public static function delete( int $id ): bool {
        global $wpdb;
        return (bool) $wpdb->delete(
            $wpdb->prefix . 'rfp_schedules',
            [ 'id' => $id ],
            [ '%d' ]
        );
    }

    /**
     * Run all tasks that are due right now.
     */
    public static function run_due_tasks() {
        global $wpdb;
        $now      = current_time( 'mysql' );
        $day_name = date( 'D', current_time( 'timestamp' ) ); // Mon, Tue, etc.

        $schedules = $wpdb->get_results(
            "SELECT * FROM {$wpdb->prefix}rfp_schedules WHERE status = 'active'",
            ARRAY_A
        );

        foreach ( $schedules as $schedule ) {
            $days = explode( ',', $schedule['run_days'] );
            if ( ! in_array( $day_name, $days, true ) ) {
                continue;
            }

            // Check if run_time matches current hour
            $run_hour = (int) explode( ':', $schedule['run_time'] )[0];
            $cur_hour = (int) date( 'G', current_time( 'timestamp' ) );
            if ( $run_hour !== $cur_hour ) {
                continue;
            }

            self::execute_task( $schedule );
        }
    }

    private static function execute_task( array $schedule ) {
        $settings = get_option( 'rfp_settings', [] );
        $limit    = min( (int) $schedule['daily_limit'], (int) ( $settings['max_daily_links'] ?? 100 ) );

        switch ( $schedule['task_type'] ) {
            case 'backlinks':
                RFP_Database::log( 'scheduler', "Running backlink task: {$schedule['name']} (limit: {$limit})", 'success' );
                break;
            case 'blog':
                RFP_Database::log( 'scheduler', "Running blog post task: {$schedule['name']}", 'success' );
                break;
            case 'email':
                RFP_Database::log( 'scheduler', "Running email creation task: {$schedule['name']}", 'success' );
                break;
            case 'scrape':
                RFP_Scraper::scrape_web();
                break;
        }

        // Update next_run
        global $wpdb;
        $wpdb->update(
            $wpdb->prefix . 'rfp_schedules',
            [ 'next_run' => self::calculate_next_run( $schedule['run_time'], explode( ',', $schedule['run_days'] ) ) ],
            [ 'id' => (int) $schedule['id'] ],
            [ '%s' ],
            [ '%d' ]
        );
    }

    private static function calculate_next_run( string $time, array $days ): string {
        $day_map = [ 'Mon' => 1, 'Tue' => 2, 'Wed' => 3, 'Thu' => 4, 'Fri' => 5, 'Sat' => 6, 'Sun' => 0 ];
        $now     = current_time( 'timestamp' );
        $cur_dow = (int) date( 'w', $now );

        foreach ( range( 0, 7 ) as $offset ) {
            $check_dow  = ( $cur_dow + $offset ) % 7;
            $check_name = array_search( $check_dow, $day_map, true );
            if ( $check_name && in_array( $check_name, $days, true ) ) {
                $ts = strtotime( "+{$offset} days " . $time, $now );
                if ( $ts > $now ) {
                    return date( 'Y-m-d H:i:s', $ts );
                }
            }
        }
        return date( 'Y-m-d H:i:s', strtotime( '+1 day', $now ) );
    }

    public static function get_stats(): array {
        global $wpdb;
        $table = $wpdb->prefix . 'rfp_schedules';
        $active = (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='active'" );
        $total_limit = (int) $wpdb->get_var( "SELECT SUM(daily_limit) FROM $table WHERE status='active'" );
        return [
            'active'      => $active,
            'total_limit' => $total_limit,
        ];
    }
}
