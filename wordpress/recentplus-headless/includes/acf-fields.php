<?php
if (!defined('ABSPATH')) exit;

if (!function_exists('acf_add_local_field_group')) return;

// Site Settings (Options Page)
acf_add_local_field_group([
    'key' => 'group_site_settings',
    'title' => 'Site Settings',
    'fields' => [
        ['key' => 'field_site_name', 'label' => 'Site Name', 'name' => 'site_name', 'type' => 'text', 'default_value' => 'RecentPlus'],
        ['key' => 'field_site_tagline', 'label' => 'Tagline', 'name' => 'site_tagline', 'type' => 'text'],
        ['key' => 'field_contact_email', 'label' => 'Contact Email', 'name' => 'contact_email', 'type' => 'email', 'default_value' => 'hello@recentplus.com'],
        ['key' => 'field_contact_phone', 'label' => 'Contact Phone', 'name' => 'contact_phone', 'type' => 'text'],
        ['key' => 'field_contact_address', 'label' => 'Address', 'name' => 'contact_address', 'type' => 'text'],
        ['key' => 'field_contact_notification_email', 'label' => 'Notification Email', 'name' => 'contact_notification_email', 'type' => 'email'],
        ['key' => 'field_social_linkedin', 'label' => 'LinkedIn URL', 'name' => 'social_linkedin', 'type' => 'url'],
        ['key' => 'field_social_twitter', 'label' => 'Twitter URL', 'name' => 'social_twitter', 'type' => 'url'],
        ['key' => 'field_social_facebook', 'label' => 'Facebook URL', 'name' => 'social_facebook', 'type' => 'url'],
        ['key' => 'field_social_instagram', 'label' => 'Instagram URL', 'name' => 'social_instagram', 'type' => 'url'],
    ],
    'location' => [[['param' => 'options_page', 'operator' => '==', 'value' => 'recentplus-settings']]],
]);

// Hero Section (Options Page)
acf_add_local_field_group([
    'key' => 'group_hero',
    'title' => 'Hero Section',
    'fields' => [
        ['key' => 'field_hero_title', 'label' => 'Hero Title', 'name' => 'hero_title', 'type' => 'text'],
        ['key' => 'field_hero_subtitle', 'label' => 'Hero Subtitle', 'name' => 'hero_subtitle', 'type' => 'textarea'],
        ['key' => 'field_hero_cta_primary_text', 'label' => 'Primary CTA Text', 'name' => 'hero_cta_primary_text', 'type' => 'text'],
        ['key' => 'field_hero_cta_primary_url', 'label' => 'Primary CTA URL', 'name' => 'hero_cta_primary_url', 'type' => 'text'],
        ['key' => 'field_hero_cta_secondary_text', 'label' => 'Secondary CTA Text', 'name' => 'hero_cta_secondary_text', 'type' => 'text'],
        ['key' => 'field_hero_cta_secondary_url', 'label' => 'Secondary CTA URL', 'name' => 'hero_cta_secondary_url', 'type' => 'text'],
        ['key' => 'field_hero_badges', 'label' => 'Trust Badges', 'name' => 'hero_badges', 'type' => 'repeater', 'sub_fields' => [
            ['key' => 'field_badge_text', 'label' => 'Badge Text', 'name' => 'badge_text', 'type' => 'text'],
        ]],
    ],
    'location' => [[['param' => 'options_page', 'operator' => '==', 'value' => 'recentplus-settings']]],
]);

// Service Fields
acf_add_local_field_group([
    'key' => 'group_service',
    'title' => 'Service Details',
    'fields' => [
        ['key' => 'field_service_icon', 'label' => 'Icon', 'name' => 'icon', 'type' => 'text', 'instructions' => 'Icon name: palette, code, layers, search, map-pin, zap, shield, arrow-right-left, plug, layout, bar-chart, server'],
        ['key' => 'field_service_features', 'label' => 'Features', 'name' => 'features', 'type' => 'repeater', 'sub_fields' => [
            ['key' => 'field_feature_text', 'label' => 'Feature', 'name' => 'feature_text', 'type' => 'text'],
        ]],
    ],
    'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'services']]],
]);

// Case Study Fields
acf_add_local_field_group([
    'key' => 'group_case_study',
    'title' => 'Case Study Details',
    'fields' => [
        ['key' => 'field_cs_client', 'label' => 'Client', 'name' => 'client', 'type' => 'text'],
        ['key' => 'field_cs_industry', 'label' => 'Industry', 'name' => 'industry', 'type' => 'text'],
        ['key' => 'field_cs_results', 'label' => 'Results', 'name' => 'results', 'type' => 'repeater', 'sub_fields' => [
            ['key' => 'field_result_text', 'label' => 'Result', 'name' => 'result_text', 'type' => 'text'],
        ]],
        ['key' => 'field_cs_services', 'label' => 'Services Used', 'name' => 'services', 'type' => 'repeater', 'sub_fields' => [
            ['key' => 'field_cs_service_text', 'label' => 'Service', 'name' => 'service_text', 'type' => 'text'],
        ]],
    ],
    'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'case-studies']]],
]);

// Testimonial Fields
acf_add_local_field_group([
    'key' => 'group_testimonial',
    'title' => 'Testimonial Details',
    'fields' => [
        ['key' => 'field_testimonial_role', 'label' => 'Role', 'name' => 'testimonial_role', 'type' => 'text'],
        ['key' => 'field_testimonial_company', 'label' => 'Company', 'name' => 'testimonial_company', 'type' => 'text'],
        ['key' => 'field_testimonial_rating', 'label' => 'Rating', 'name' => 'testimonial_rating', 'type' => 'number', 'min' => 1, 'max' => 5, 'default_value' => 5],
    ],
    'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'testimonials']]],
]);

// Team Member Fields
acf_add_local_field_group([
    'key' => 'group_team',
    'title' => 'Team Member Details',
    'fields' => [
        ['key' => 'field_team_role', 'label' => 'Role', 'name' => 'team_role', 'type' => 'text'],
        ['key' => 'field_team_skills', 'label' => 'Skills', 'name' => 'team_skills', 'type' => 'repeater', 'sub_fields' => [
            ['key' => 'field_skill_text', 'label' => 'Skill', 'name' => 'skill_text', 'type' => 'text'],
        ]],
    ],
    'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'team-members']]],
]);

// FAQ Fields
acf_add_local_field_group([
    'key' => 'group_faq',
    'title' => 'FAQ Details',
    'fields' => [
        ['key' => 'field_faq_category', 'label' => 'Category', 'name' => 'faq_category', 'type' => 'text'],
    ],
    'location' => [[['param' => 'post_type', 'operator' => '==', 'value' => 'faqs']]],
]);

// Register Options Page
if (function_exists('acf_add_options_page')) {
    acf_add_options_page([
        'page_title' => 'RecentPlus Settings',
        'menu_title' => 'RecentPlus',
        'menu_slug' => 'recentplus-settings',
        'capability' => 'edit_posts',
        'redirect' => false,
        'icon_url' => 'dashicons-admin-site-alt3',
    ]);
}
