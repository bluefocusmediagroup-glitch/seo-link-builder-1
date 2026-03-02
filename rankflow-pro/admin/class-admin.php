<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Admin {

    public static function init() {
        add_action( 'admin_menu',            [ __CLASS__, 'register_menus' ] );
        add_action( 'admin_enqueue_scripts', [ __CLASS__, 'enqueue_assets' ] );
        add_action( 'admin_post_rfp_save_settings', [ __CLASS__, 'handle_save_settings' ] );
    }

    public static function register_menus() {
        add_menu_page(
            'RankFlow Pro',
            'RankFlow Pro',
            'manage_options',
            'rankflow-pro',
            [ __CLASS__, 'page_dashboard' ],
            'data:image/svg+xml;base64,' . base64_encode( '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' ),
            30
        );

        $pages = [
            [ 'rankflow-campaigns',    'Campaigns',     'page_campaigns' ],
            [ 'rankflow-backlinks',    'Backlinks',     'page_backlinks' ],
            [ 'rankflow-scrape-sites', 'Scrape Sites',  'page_scrape_sites' ],
            [ 'rankflow-blog',         'Blog Generator','page_blog' ],
            [ 'rankflow-scheduler',    'Scheduler',     'page_scheduler' ],
            [ 'rankflow-emails',       'Emails',        'page_emails' ],
            [ 'rankflow-reports',      'Reports',       'page_reports' ],
            [ 'rankflow-settings',     'Settings',      'page_settings' ],
        ];

        foreach ( $pages as [ $slug, $title, $callback ] ) {
            add_submenu_page(
                'rankflow-pro',
                "RankFlow Pro — {$title}",
                $title,
                'manage_options',
                $slug,
                [ __CLASS__, $callback ]
            );
        }
    }

    public static function enqueue_assets( string $hook ) {
        if ( strpos( $hook, 'rankflow' ) === false && $hook !== 'toplevel_page_rankflow-pro' ) {
            return;
        }

        wp_enqueue_style(
            'rfp-admin',
            RFP_PLUGIN_URL . 'admin/css/admin.css',
            [],
            RFP_VERSION
        );

        wp_enqueue_script(
            'chart-js',
            'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js',
            [],
            '4.4.0',
            true
        );

        wp_enqueue_script(
            'rfp-admin',
            RFP_PLUGIN_URL . 'admin/js/admin.js',
            [ 'jquery', 'chart-js' ],
            RFP_VERSION,
            true
        );

        wp_localize_script( 'rfp-admin', 'rfpData', [
            'apiBase' => rest_url( 'rankflow-pro/v1' ),
            'nonce'   => wp_create_nonce( 'wp_rest' ),
            'ajaxUrl' => admin_url( 'admin-ajax.php' ),
        ] );
    }

    // -------------------------------------------------------------------------
    // Page renderers — each loads its template file
    // -------------------------------------------------------------------------

    public static function page_dashboard()    { self::render( 'dashboard' ); }
    public static function page_campaigns()    { self::render( 'campaigns' ); }
    public static function page_backlinks()    { self::render( 'backlinks' ); }
    public static function page_scrape_sites() { self::render( 'scrape-sites' ); }
    public static function page_blog()         { self::render( 'blog-generator' ); }
    public static function page_scheduler()    { self::render( 'scheduler' ); }
    public static function page_emails()       { self::render( 'emails' ); }
    public static function page_reports()      { self::render( 'reports' ); }
    public static function page_settings()     { self::render( 'settings' ); }

    private static function render( string $page ) {
        $file = RFP_PLUGIN_DIR . "admin/pages/{$page}.php";
        if ( file_exists( $file ) ) {
            include $file;
        } else {
            echo '<div class="rfp-wrap"><p>Page not found: ' . esc_html( $page ) . '</p></div>';
        }
    }

    public static function handle_save_settings() {
        if ( ! current_user_can( 'manage_options' ) ) {
            wp_die( 'Unauthorized' );
        }
        check_admin_referer( 'rfp_settings_nonce' );

        $current  = get_option( 'rfp_settings', [] );
        $fields   = [
            'max_daily_links', 'velocity_warning', 'manual_approval', 'drip_feed',
            'auto_retry', 'retry_attempts', 'captcha_service', 'proxy_mode',
            'email_notifications', 'desktop_notifications', 'notify_on_error', 'notify_on_complete',
        ];
        foreach ( $fields as $field ) {
            $current[ $field ] = sanitize_text_field( $_POST[ $field ] ?? '' );
        }
        foreach ( [ 'openai_key', 'captcha_key', 'anticaptcha_key' ] as $key ) {
            if ( ! empty( $_POST[ $key ] ) ) {
                $current[ $key ] = sanitize_text_field( $_POST[ $key ] );
            }
        }
        update_option( 'rfp_settings', $current );

        wp_redirect( admin_url( 'admin.php?page=rankflow-settings&saved=1' ) );
        exit;
    }

    /**
     * Helper: render a stat card.
     */
    public static function stat_card( string $label, $value, string $color = '#3b82f6', string $icon = '' ): void {
        ?>
        <div class="rfp-stat-card">
            <?php if ( $icon ) : ?>
            <div class="rfp-stat-icon" style="background:<?php echo esc_attr( $color ); ?>22;">
                <span class="dashicons <?php echo esc_attr( $icon ); ?>" style="color:<?php echo esc_attr( $color ); ?>;"></span>
            </div>
            <?php endif; ?>
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:<?php echo esc_attr( $color ); ?>;"><?php echo esc_html( $value ); ?></div>
                <div class="rfp-stat-label"><?php echo esc_html( $label ); ?></div>
            </div>
        </div>
        <?php
    }

    /**
     * Helper: render a badge.
     */
    public static function badge( string $text, string $type = 'blue' ): void {
        echo '<span class="rfp-badge rfp-badge-' . esc_attr( $type ) . '">' . esc_html( $text ) . '</span>';
    }

    /**
     * Helper: render a progress bar.
     */
    public static function progress_bar( int $percent ): void {
        ?>
        <div class="rfp-progress-bar">
            <div class="rfp-progress-fill" style="width:<?php echo esc_attr( $percent ); ?>%;"></div>
        </div>
        <?php
    }
}
