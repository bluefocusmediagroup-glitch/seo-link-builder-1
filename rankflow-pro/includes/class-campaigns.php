<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Campaigns {

    public static function get_all( array $args = [] ): array {
        global $wpdb;
        $table  = $wpdb->prefix . 'rfp_campaigns';
        $status = $args['status'] ?? '';
        $sql    = "SELECT * FROM $table";
        if ( $status ) {
            $sql .= $wpdb->prepare( ' WHERE status = %s', $status );
        }
        $sql .= ' ORDER BY created_at DESC';
        return $wpdb->get_results( $sql, ARRAY_A ) ?: [];
    }

    public static function get( int $id ): ?array {
        global $wpdb;
        $row = $wpdb->get_row(
            $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}rfp_campaigns WHERE id = %d", $id ),
            ARRAY_A
        );
        return $row ?: null;
    }

    public static function create( array $data ): int|false {
        global $wpdb;
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'rfp_campaigns',
            [
                'name'        => sanitize_text_field( $data['name'] ?? '' ),
                'target_url'  => esc_url_raw( $data['target_url'] ?? '' ),
                'anchor_text' => sanitize_text_field( $data['anchor_text'] ?? '' ),
                'tier1'       => (int) ( $data['tier1'] ?? 1 ),
                'tier2'       => (int) ( $data['tier2'] ?? 1 ),
                'tier3'       => (int) ( $data['tier3'] ?? 0 ),
                'link_type'   => sanitize_text_field( $data['link_type'] ?? 'all' ),
                'status'      => 'active',
            ],
            [ '%s', '%s', '%s', '%d', '%d', '%d', '%s', '%s' ]
        );
        if ( $inserted ) {
            $id = $wpdb->insert_id;
            RFP_Database::log( 'campaign', "Campaign created: {$data['name']}", 'success' );
            return $id;
        }
        return false;
    }

    public static function update_status( int $id, string $status ): bool {
        global $wpdb;
        return (bool) $wpdb->update(
            $wpdb->prefix . 'rfp_campaigns',
            [ 'status' => sanitize_text_field( $status ) ],
            [ 'id' => $id ],
            [ '%s' ],
            [ '%d' ]
        );
    }

    public static function delete( int $id ): bool {
        global $wpdb;
        return (bool) $wpdb->delete(
            $wpdb->prefix . 'rfp_campaigns',
            [ 'id' => $id ],
            [ '%d' ]
        );
    }

    public static function get_stats(): array {
        global $wpdb;
        $table = $wpdb->prefix . 'rfp_campaigns';
        return [
            'total'  => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table" ),
            'active' => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='active'" ),
            'paused' => (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='paused'" ),
        ];
    }
}
