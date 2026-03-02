<?php
/**
 * Plugin Name: RankFlow Pro
 * Plugin URI:  https://rankflowpro.com
 * Description: Personal SEO automation tool — backlink building, content creation, campaign scheduling, web scraping, blog posting, email automation, and captcha solving.
 * Version:     1.0.0
 * Author:      RankFlow Pro
 * Author URI:  https://rankflowpro.com
 * License:     GPL-2.0+
 * Text Domain: rankflow-pro
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Constants
define( 'RFP_VERSION',     '1.0.0' );
define( 'RFP_PLUGIN_DIR',  plugin_dir_path( __FILE__ ) );
define( 'RFP_PLUGIN_URL',  plugin_dir_url( __FILE__ ) );
define( 'RFP_PLUGIN_FILE', __FILE__ );

// Autoload includes
require_once RFP_PLUGIN_DIR . 'includes/class-database.php';
require_once RFP_PLUGIN_DIR . 'includes/class-campaigns.php';
require_once RFP_PLUGIN_DIR . 'includes/class-backlinks.php';
require_once RFP_PLUGIN_DIR . 'includes/class-scraper.php';
require_once RFP_PLUGIN_DIR . 'includes/class-blog-generator.php';
require_once RFP_PLUGIN_DIR . 'includes/class-scheduler.php';
require_once RFP_PLUGIN_DIR . 'includes/class-emails.php';
require_once RFP_PLUGIN_DIR . 'includes/class-captcha.php';
require_once RFP_PLUGIN_DIR . 'includes/class-rest-api.php';
require_once RFP_PLUGIN_DIR . 'admin/class-admin.php';

// Activation / Deactivation
register_activation_hook( __FILE__,   [ 'RFP_Database', 'install' ] );
register_deactivation_hook( __FILE__, [ 'RFP_Database', 'deactivate' ] );
register_uninstall_hook( __FILE__,    [ 'RFP_Database', 'uninstall' ] );

// Boot
add_action( 'plugins_loaded', function () {
    RFP_Admin::init();
    RFP_REST_API::init();
    RFP_Scheduler::init_cron();
} );
