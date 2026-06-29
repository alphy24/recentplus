<?php
if (!defined('ABSPATH')) exit;

class RecentPlus_CORS {

    public static function init() {
        add_action('rest_api_init', [__CLASS__, 'add_cors_headers']);
        add_action('init', [__CLASS__, 'handle_preflight']);
    }

    public static function add_cors_headers() {
        $allowed_origins = self::get_allowed_origins();

        remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
        add_filter('rest_pre_serve_request', function ($value) use ($allowed_origins) {
            $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

            if (in_array($origin, $allowed_origins, true)) {
                header('Access-Control-Allow-Origin: ' . $origin);
                header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
                header('Access-Control-Allow-Headers: Content-Type, Authorization');
                header('Access-Control-Allow-Credentials: true');
            }

            return $value;
        });
    }

    public static function handle_preflight() {
        if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
            $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
            $allowed = self::get_allowed_origins();

            if (in_array($origin, $allowed, true)) {
                header('Access-Control-Allow-Origin: ' . $origin);
                header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
                header('Access-Control-Allow-Headers: Content-Type, Authorization');
                status_header(200);
                exit;
            }
        }
    }

    private static function get_allowed_origins() {
        $origins = get_field('allowed_origins', 'option') ?: [];
        $defaults = [
            'http://localhost:3000',
            'https://recentplus.com',
            'https://www.recentplus.com',
        ];
        return array_unique(array_merge($defaults, (array) $origins));
    }
}
