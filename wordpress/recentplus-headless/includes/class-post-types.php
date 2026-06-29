<?php
if (!defined('ABSPATH')) exit;

class RecentPlus_Post_Types {

    public static function register() {
        self::register_services();
        self::register_case_studies();
        self::register_testimonials();
        self::register_team_members();
        self::register_faqs();
        self::register_contact_submissions();
    }

    private static function register_services() {
        register_post_type('services', [
            'labels' => [
                'name' => 'Services',
                'singular_name' => 'Service',
                'add_new' => 'Add New Service',
                'edit_item' => 'Edit Service',
            ],
            'public' => true,
            'show_in_rest' => true,
            'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'custom-fields'],
            'menu_icon' => 'dashicons-admin-tools',
            'rewrite' => ['slug' => 'services'],
            'has_archive' => true,
        ]);
    }

    private static function register_case_studies() {
        register_post_type('case-studies', [
            'labels' => [
                'name' => 'Case Studies',
                'singular_name' => 'Case Study',
                'add_new' => 'Add New Case Study',
                'edit_item' => 'Edit Case Study',
            ],
            'public' => true,
            'show_in_rest' => true,
            'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'custom-fields'],
            'menu_icon' => 'dashicons-portfolio',
            'rewrite' => ['slug' => 'case-studies'],
            'has_archive' => true,
        ]);
    }

    private static function register_testimonials() {
        register_post_type('testimonials', [
            'labels' => [
                'name' => 'Testimonials',
                'singular_name' => 'Testimonial',
            ],
            'public' => true,
            'show_in_rest' => true,
            'supports' => ['title', 'editor', 'thumbnail', 'custom-fields'],
            'menu_icon' => 'dashicons-format-quote',
            'rewrite' => ['slug' => 'testimonials'],
        ]);
    }

    private static function register_team_members() {
        register_post_type('team-members', [
            'labels' => [
                'name' => 'Team Members',
                'singular_name' => 'Team Member',
            ],
            'public' => true,
            'show_in_rest' => true,
            'supports' => ['title', 'editor', 'thumbnail', 'custom-fields'],
            'menu_icon' => 'dashicons-groups',
            'rewrite' => ['slug' => 'team'],
        ]);
    }

    private static function register_faqs() {
        register_post_type('faqs', [
            'labels' => [
                'name' => 'FAQs',
                'singular_name' => 'FAQ',
            ],
            'public' => true,
            'show_in_rest' => true,
            'supports' => ['title', 'editor', 'custom-fields'],
            'menu_icon' => 'dashicons-editor-help',
            'rewrite' => ['slug' => 'faqs'],
        ]);
    }

    private static function register_contact_submissions() {
        register_post_type('contact-submissions', [
            'labels' => [
                'name' => 'Contact Submissions',
                'singular_name' => 'Contact Submission',
            ],
            'public' => false,
            'show_ui' => true,
            'show_in_rest' => false,
            'supports' => ['title', 'editor', 'custom-fields'],
            'menu_icon' => 'dashicons-email',
            'capability_type' => 'post',
            'capabilities' => [
                'create_posts' => 'do_not_allow',
            ],
            'map_meta_cap' => true,
        ]);
    }
}
