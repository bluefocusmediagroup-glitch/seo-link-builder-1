<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Database {

    public static function install() {
        global $wpdb;
        $charset = $wpdb->get_charset_collate();

        require_once ABSPATH . 'wp-admin/includes/upgrade.php';

        // Campaigns table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_campaigns (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            name        VARCHAR(255)    NOT NULL,
            target_url  TEXT            NOT NULL,
            anchor_text VARCHAR(255)    NOT NULL DEFAULT '',
            tier1       TINYINT(1)      NOT NULL DEFAULT 1,
            tier2       TINYINT(1)      NOT NULL DEFAULT 1,
            tier3       TINYINT(1)      NOT NULL DEFAULT 0,
            link_type   VARCHAR(100)    NOT NULL DEFAULT 'all',
            status      VARCHAR(20)     NOT NULL DEFAULT 'active',
            progress    TINYINT         NOT NULL DEFAULT 0,
            created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        ) $charset;" );

        // Backlinks table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_backlinks (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            campaign_id BIGINT UNSIGNED NOT NULL DEFAULT 0,
            url         TEXT            NOT NULL,
            target_url  TEXT            NOT NULL,
            anchor_text VARCHAR(255)    NOT NULL DEFAULT '',
            link_type   VARCHAR(50)     NOT NULL DEFAULT 'social',
            da          TINYINT         NOT NULL DEFAULT 0,
            tier        TINYINT         NOT NULL DEFAULT 1,
            status      VARCHAR(20)     NOT NULL DEFAULT 'pending',
            created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY campaign_id (campaign_id)
        ) $charset;" );

        // Scraped sites table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_sites (
            id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            url          VARCHAR(255)    NOT NULL,
            da           TINYINT         NOT NULL DEFAULT 0,
            pa           TINYINT         NOT NULL DEFAULT 0,
            site_type    VARCHAR(50)     NOT NULL DEFAULT 'social',
            tags         TEXT            NOT NULL DEFAULT '',
            quality      TINYINT         NOT NULL DEFAULT 3,
            status       VARCHAR(20)     NOT NULL DEFAULT 'active',
            posts_made   INT             NOT NULL DEFAULT 0,
            last_checked DATETIME        NULL,
            created_at   DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY url (url)
        ) $charset;" );

        // Blog posts table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_blog_posts (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            title       VARCHAR(500)    NOT NULL,
            content     LONGTEXT        NOT NULL,
            keyword     VARCHAR(255)    NOT NULL DEFAULT '',
            target_url  TEXT            NOT NULL DEFAULT '',
            anchor_text VARCHAR(255)    NOT NULL DEFAULT '',
            platform    VARCHAR(100)    NOT NULL DEFAULT '',
            status      VARCHAR(20)     NOT NULL DEFAULT 'draft',
            posted_url  TEXT            NULL,
            created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        ) $charset;" );

        // Scheduled tasks table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_schedules (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            name        VARCHAR(255)    NOT NULL,
            task_type   VARCHAR(50)     NOT NULL DEFAULT 'backlinks',
            run_time    VARCHAR(10)     NOT NULL DEFAULT '09:00',
            run_days    VARCHAR(100)    NOT NULL DEFAULT 'Mon,Wed,Fri',
            daily_limit INT             NOT NULL DEFAULT 50,
            drip_feed   TINYINT(1)      NOT NULL DEFAULT 1,
            status      VARCHAR(20)     NOT NULL DEFAULT 'active',
            next_run    DATETIME        NULL,
            created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        ) $charset;" );

        // Email accounts table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_emails (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            email       VARCHAR(255)    NOT NULL,
            password    TEXT            NOT NULL,
            provider    VARCHAR(50)     NOT NULL DEFAULT 'gmail',
            used_for    TEXT            NOT NULL DEFAULT '',
            verified    TINYINT(1)      NOT NULL DEFAULT 0,
            status      VARCHAR(20)     NOT NULL DEFAULT 'pending',
            created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY email (email)
        ) $charset;" );

        // Activity log table
        dbDelta( "CREATE TABLE {$wpdb->prefix}rfp_activity (
            id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            type        VARCHAR(50)     NOT NULL DEFAULT 'info',
            message     TEXT            NOT NULL,
            status      VARCHAR(20)     NOT NULL DEFAULT 'success',
            created_at  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        ) $charset;" );

        update_option( 'rfp_db_version', RFP_VERSION );

        // Default settings
        if ( ! get_option( 'rfp_settings' ) ) {
            update_option( 'rfp_settings', [
                'max_daily_links'       => 100,
                'velocity_warning'      => 80,
                'manual_approval'       => 0,
                'drip_feed'             => 1,
                'auto_retry'            => 1,
                'retry_attempts'        => 3,
                'openai_key'            => '',
                'captcha_service'       => '2captcha',
                'captcha_key'           => '',
                'anticaptcha_key'       => '',
                'proxy_mode'            => 'rotating',
                'email_notifications'   => 1,
                'desktop_notifications' => 1,
                'notify_on_error'       => 1,
                'notify_on_complete'    => 1,
            ] );
        }
    }

    public static function deactivate() {
        wp_clear_scheduled_hook( 'rfp_run_scheduled_tasks' );
    }

    public static function uninstall() {
        global $wpdb;
        $tables = [
            'rfp_campaigns', 'rfp_backlinks', 'rfp_sites',
            'rfp_blog_posts', 'rfp_schedules', 'rfp_emails', 'rfp_activity',
        ];
        foreach ( $tables as $table ) {
            $wpdb->query( "DROP TABLE IF EXISTS {$wpdb->prefix}{$table}" );
        }
        delete_option( 'rfp_settings' );
        delete_option( 'rfp_db_version' );
    }

    /**
     * Log an activity entry.
     */
    public static function log( string $type, string $message, string $status = 'success' ) {
        global $wpdb;
        $wpdb->insert(
            $wpdb->prefix . 'rfp_activity',
            compact( 'type', 'message', 'status' ),
            [ '%s', '%s', '%s' ]
        );
    }
}
