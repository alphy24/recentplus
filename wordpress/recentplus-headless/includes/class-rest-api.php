<?php
if (!defined('ABSPATH')) exit;

class RecentPlus_REST_API {

    public static function register_routes() {
        register_rest_route('recentplus/v1', '/hero', [
            'methods' => 'GET',
            'callback' => [__CLASS__, 'get_hero'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_route('recentplus/v1', '/settings', [
            'methods' => 'GET',
            'callback' => [__CLASS__, 'get_settings'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_route('recentplus/v1', '/testimonials', [
            'methods' => 'GET',
            'callback' => [__CLASS__, 'get_testimonials'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_route('recentplus/v1', '/team', [
            'methods' => 'GET',
            'callback' => [__CLASS__, 'get_team'],
            'permission_callback' => '__return_true',
        ]);

        register_rest_route('recentplus/v1', '/faqs', [
            'methods' => 'GET',
            'callback' => [__CLASS__, 'get_faqs'],
            'permission_callback' => '__return_true',
        ]);
    }

    public static function get_hero() {
        return rest_ensure_response([
            'title' => get_field('hero_title', 'option') ?: 'Websites, SEO, and Digital Systems Built for Growth',
            'subtitle' => get_field('hero_subtitle', 'option') ?: 'RecentPlus helps businesses build fast, SEO-ready, conversion-focused websites.',
            'ctaPrimary' => [
                'text' => get_field('hero_cta_primary_text', 'option') ?: 'Get a Free Website Audit',
                'url' => get_field('hero_cta_primary_url', 'option') ?: '/contact',
            ],
            'ctaSecondary' => [
                'text' => get_field('hero_cta_secondary_text', 'option') ?: 'View Our Services',
                'url' => get_field('hero_cta_secondary_url', 'option') ?: '/services',
            ],
            'badges' => get_field('hero_badges', 'option') ?: [
                '20+ Years Experience',
                'WordPress Expert',
                'SEO-Ready Websites',
                'Headless CMS',
                'Server & Migration Support',
            ],
        ]);
    }

    public static function get_settings() {
        return rest_ensure_response([
            'siteName' => get_field('site_name', 'option') ?: 'RecentPlus',
            'tagline' => get_field('site_tagline', 'option') ?: '',
            'email' => get_field('contact_email', 'option') ?: 'hello@recentplus.com',
            'phone' => get_field('contact_phone', 'option') ?: '',
            'address' => get_field('contact_address', 'option') ?: '',
            'socialLinks' => [
                'linkedin' => get_field('social_linkedin', 'option') ?: '',
                'twitter' => get_field('social_twitter', 'option') ?: '',
                'facebook' => get_field('social_facebook', 'option') ?: '',
                'instagram' => get_field('social_instagram', 'option') ?: '',
            ],
        ]);
    }

    public static function get_testimonials() {
        $posts = get_posts([
            'post_type' => 'testimonials',
            'posts_per_page' => -1,
            'post_status' => 'publish',
        ]);

        $testimonials = array_map(function ($post) {
            return [
                'id' => $post->ID,
                'name' => $post->post_title,
                'role' => get_field('testimonial_role', $post->ID) ?: '',
                'company' => get_field('testimonial_company', $post->ID) ?: '',
                'content' => $post->post_content,
                'rating' => (int) (get_field('testimonial_rating', $post->ID) ?: 5),
                'image' => get_the_post_thumbnail_url($post->ID, 'thumbnail') ?: '',
            ];
        }, $posts);

        return rest_ensure_response($testimonials);
    }

    public static function get_team() {
        $posts = get_posts([
            'post_type' => 'team-members',
            'posts_per_page' => -1,
            'post_status' => 'publish',
        ]);

        $team = array_map(function ($post) {
            return [
                'id' => $post->ID,
                'name' => $post->post_title,
                'role' => get_field('team_role', $post->ID) ?: '',
                'bio' => $post->post_content,
                'image' => get_the_post_thumbnail_url($post->ID, 'medium') ?: '',
                'skills' => get_field('team_skills', $post->ID) ?: [],
            ];
        }, $posts);

        return rest_ensure_response($team);
    }

    public static function get_faqs() {
        $posts = get_posts([
            'post_type' => 'faqs',
            'posts_per_page' => -1,
            'post_status' => 'publish',
            'orderby' => 'menu_order',
            'order' => 'ASC',
        ]);

        $faqs = array_map(function ($post) {
            return [
                'id' => $post->ID,
                'question' => $post->post_title,
                'answer' => $post->post_content,
                'category' => get_field('faq_category', $post->ID) ?: '',
            ];
        }, $posts);

        return rest_ensure_response($faqs);
    }
}
