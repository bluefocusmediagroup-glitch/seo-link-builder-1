<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Backlinks {

    public static function get_all( array $args = [] ): array {
        global $wpdb;
        $table  = $wpdb->prefix . 'rfp_backlinks';
        $where  = [];
        $values = [];

        if ( ! empty( $args['status'] ) ) {
            $where[]  = 'status = %s';
            $values[] = $args['status'];
        }
        if ( ! empty( $args['campaign_id'] ) ) {
            $where[]  = 'campaign_id = %d';
            $values[] = (int) $args['campaign_id'];
        }
        if ( ! empty( $args['link_type'] ) ) {
            $where[]  = 'link_type = %s';
            $values[] = $args['link_type'];
        }
        if ( ! empty( $args['search'] ) ) {
            $where[]  = '(url LIKE %s OR anchor_text LIKE %s)';
            $like     = '%' . $wpdb->esc_like( $args['search'] ) . '%';
            $values[] = $like;
            $values[] = $like;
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
            $wpdb->prefix . 'rfp_backlinks',
            [
                'campaign_id' => (int) ( $data['campaign_id'] ?? 0 ),
                'url'         => esc_url_raw( $data['url'] ?? '' ),
                'target_url'  => esc_url_raw( $data['target_url'] ?? '' ),
                'anchor_text' => sanitize_text_field( $data['anchor_text'] ?? '' ),
                'link_type'   => sanitize_text_field( $data['link_type'] ?? 'social' ),
                'da'          => (int) ( $data['da'] ?? 0 ),
                'tier'        => (int) ( $data['tier'] ?? 1 ),
                'status'      => 'pending',
            ],
            [ '%d', '%s', '%s', '%s', '%s', '%d', '%d', '%s' ]
        );
        if ( $inserted ) {
            RFP_Database::log( 'backlink', "Backlink added: {$data['url']}", 'success' );
            return $wpdb->insert_id;
        }
        return false;
    }

    public static function update_status( int $id, string $status ): bool {
        global $wpdb;
        return (bool) $wpdb->update(
            $wpdb->prefix . 'rfp_backlinks',
            [ 'status' => sanitize_text_field( $status ) ],
            [ 'id' => $id ],
            [ '%s' ],
            [ '%d' ]
        );
    }

    public static function delete( int $id ): bool {
        global $wpdb;
        return (bool) $wpdb->delete(
            $wpdb->prefix . 'rfp_backlinks',
            [ 'id' => $id ],
            [ '%d' ]
        );
    }

    public static function get_stats(): array {
        global $wpdb;
        $table = $wpdb->prefix . 'rfp_backlinks';
        $total   = (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table" );
        $indexed = (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='indexed'" );
        $pending = (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='pending'" );
        $not_idx = (int) $wpdb->get_var( "SELECT COUNT(*) FROM $table WHERE status='not-indexed'" );
        return [
            'total'       => $total,
            'indexed'     => $indexed,
            'pending'     => $pending,
            'not_indexed' => $not_idx,
            'index_rate'  => $total > 0 ? round( ( $indexed / $total ) * 100, 1 ) : 0,
        ];
    }

    /**
     * Simulate checking index status via Google Search Console API or scraping.
     * In production this would call an external API.
     */
    public static function check_index_status( int $id ): string {
        // Placeholder: randomly assign status for demo
        $statuses = [ 'indexed', 'indexed', 'indexed', 'pending', 'not-indexed' ];
        $status   = $statuses[ array_rand( $statuses ) ];
        self::update_status( $id, $status );
        return $status;
    }
}
