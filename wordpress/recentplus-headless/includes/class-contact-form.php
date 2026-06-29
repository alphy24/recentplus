<?php
if (!defined('ABSPATH')) exit;

class RecentPlus_Contact_Form {

    public static function register_routes() {
        register_rest_route('recentplus/v1', '/contact', [
            'methods' => 'POST',
            'callback' => [__CLASS__, 'handle_submission'],
            'permission_callback' => '__return_true',
        ]);
    }

    public static function handle_submission($request) {
        $params = $request->get_json_params();

        // Honeypot check
        if (!empty($params['website_url_confirm'])) {
            return rest_ensure_response(['success' => true, 'message' => 'Thank you!']);
        }

        $name = sanitize_text_field($params['name'] ?? '');
        $email = sanitize_email($params['email'] ?? '');
        $phone = sanitize_text_field($params['phone'] ?? '');
        $website = esc_url_raw($params['website'] ?? '');
        $service = sanitize_text_field($params['service'] ?? '');
        $message = sanitize_textarea_field($params['message'] ?? '');

        if (empty($name) || empty($email) || empty($service) || empty($message)) {
            return new WP_Error('missing_fields', 'Please fill in all required fields.', ['status' => 400]);
        }

        if (!is_email($email)) {
            return new WP_Error('invalid_email', 'Please enter a valid email address.', ['status' => 400]);
        }

        // Rate limiting: max 3 submissions per hour per IP
        $ip = $_SERVER['REMOTE_ADDR'] ?? '';
        $rate_key = 'recentplus_contact_' . md5($ip);
        $count = (int) get_transient($rate_key);
        if ($count >= 3) {
            return new WP_Error('rate_limit', 'Too many submissions. Please try again later.', ['status' => 429]);
        }
        set_transient($rate_key, $count + 1, HOUR_IN_SECONDS);

        // Save as custom post type
        $post_id = wp_insert_post([
            'post_type' => 'contact-submissions',
            'post_title' => $name . ' — ' . $service,
            'post_content' => $message,
            'post_status' => 'publish',
            'meta_input' => [
                'contact_email' => $email,
                'contact_phone' => $phone,
                'contact_website' => $website,
                'contact_service' => $service,
                'contact_ip' => $ip,
            ],
        ]);

        if (is_wp_error($post_id)) {
            return new WP_Error('save_failed', 'Failed to save submission.', ['status' => 500]);
        }

        // Send email notification
        $notification_email = get_field('contact_notification_email', 'option')
            ?: get_option('admin_email');

        $subject = '[RecentPlus] New Contact: ' . $name . ' — ' . $service;
        $body = "New contact form submission:\n\n";
        $body .= "Name: {$name}\n";
        $body .= "Email: {$email}\n";
        $body .= "Phone: {$phone}\n";
        $body .= "Website: {$website}\n";
        $body .= "Service: {$service}\n\n";
        $body .= "Message:\n{$message}\n";

        wp_mail($notification_email, $subject, $body, [
            'Reply-To: ' . $name . ' <' . $email . '>',
        ]);

        return rest_ensure_response([
            'success' => true,
            'message' => "Thank you, {$name}! We'll be in touch within 24 hours.",
        ]);
    }
}
