<?php
/**
 * Plugin Name: RecentPlus Headless CMS
 * Description: Headless CMS backend for RecentPlus agency website. Provides custom post types, ACF fields, REST API endpoints, and contact form handling.
 * Version: 1.0.0
 * Author: RecentPlus
 * Text Domain: recentplus
 * Requires Plugins: advanced-custom-fields-pro
 */

if (!defined('ABSPATH')) {
    exit;
}

define('RECENTPLUS_VERSION', '1.0.0');
define('RECENTPLUS_PATH', plugin_dir_path(__FILE__));

require_once RECENTPLUS_PATH . 'includes/class-post-types.php';
require_once RECENTPLUS_PATH . 'includes/class-rest-api.php';
require_once RECENTPLUS_PATH . 'includes/class-contact-form.php';
require_once RECENTPLUS_PATH . 'includes/class-cors.php';

class RecentPlus_Headless_CMS {

    public function __construct() {
        add_action('init', [$this, 'init']);
        add_action('rest_api_init', [$this, 'register_rest_routes']);
        add_action('acf/init', [$this, 'register_acf_fields']);
    }

    public function init() {
        RecentPlus_Post_Types::register();
    }

    public function register_rest_routes() {
        RecentPlus_REST_API::register_routes();
        RecentPlus_Contact_Form::register_routes();
    }

    public function register_acf_fields() {
        if (!function_exists('acf_add_local_field_group')) {
            return;
        }
        require_once RECENTPLUS_PATH . 'includes/acf-fields.php';
    }
}

new RecentPlus_Headless_CMS();
RecentPlus_CORS::init();
