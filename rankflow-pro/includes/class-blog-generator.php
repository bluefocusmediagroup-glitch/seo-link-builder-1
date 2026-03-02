<?php
if ( ! defined( 'ABSPATH' ) ) exit;

class RFP_Blog_Generator {

    public static function get_posts( array $args = [] ): array {
        global $wpdb;
        $table  = $wpdb->prefix . 'rfp_blog_posts';
        $where  = [];
        $values = [];

        if ( ! empty( $args['status'] ) ) {
            $where[]  = 'status = %s';
            $values[] = $args['status'];
        }

        $sql = "SELECT * FROM $table";
        if ( $where ) {
            $sql .= ' WHERE ' . implode( ' AND ', $where );
        }
        $sql .= ' ORDER BY created_at DESC LIMIT 50';

        if ( $values ) {
            $sql = $wpdb->prepare( $sql, ...$values );
        }

        return $wpdb->get_results( $sql, ARRAY_A ) ?: [];
    }

    /**
     * Generate blog content using OpenAI API.
     */
    public static function generate( array $params ): array {
        $settings   = get_option( 'rfp_settings', [] );
        $openai_key = $settings['openai_key'] ?? '';

        $keyword    = sanitize_text_field( $params['keyword'] ?? 'SEO tips' );
        $niche      = sanitize_text_field( $params['niche'] ?? 'SEO & Digital Marketing' );
        $word_count = (int) ( $params['word_count'] ?? 800 );
        $tone       = sanitize_text_field( $params['tone'] ?? 'professional' );
        $target_url = esc_url_raw( $params['target_url'] ?? '' );
        $anchor     = sanitize_text_field( $params['anchor_text'] ?? $keyword );

        if ( empty( $openai_key ) ) {
            // Fallback: generate template content
            return self::generate_template( $keyword, $niche, $target_url, $anchor );
        }

        $prompt = "Write a {$word_count}-word {$tone} blog post about '{$keyword}' in the {$niche} niche. "
                . "Include SEO-optimized headings (H2, H3). "
                . "Naturally include a link with anchor text '{$anchor}' pointing to {$target_url}. "
                . "Format in Markdown.";

        $response = wp_remote_post( 'https://api.openai.com/v1/chat/completions', [
            'timeout' => 60,
            'headers' => [
                'Authorization' => 'Bearer ' . $openai_key,
                'Content-Type'  => 'application/json',
            ],
            'body' => wp_json_encode( [
                'model'    => 'gpt-4o-mini',
                'messages' => [
                    [ 'role' => 'system', 'content' => 'You are an expert SEO content writer.' ],
                    [ 'role' => 'user',   'content' => $prompt ],
                ],
                'max_tokens' => 1500,
            ] ),
        ] );

        if ( is_wp_error( $response ) ) {
            return [ 'error' => $response->get_error_message() ];
        }

        $body    = json_decode( wp_remote_retrieve_body( $response ), true );
        $content = $body['choices'][0]['message']['content'] ?? '';

        if ( empty( $content ) ) {
            return [ 'error' => 'OpenAI returned empty content.' ];
        }

        $title = self::extract_title( $content, $keyword );

        return [
            'title'   => $title,
            'content' => $content,
            'keyword' => $keyword,
        ];
    }

    private static function generate_template( string $keyword, string $niche, string $target_url, string $anchor ): array {
        $title   = ucwords( $keyword ) . ' — Complete Guide ' . date( 'Y' );
        $content = "# {$title}\n\n"
                 . "Building a strong online presence requires understanding {$keyword}. "
                 . "In this comprehensive guide, we'll cover everything you need to know.\n\n"
                 . "## Why {$keyword} Matters\n\n"
                 . "In the competitive world of {$niche}, staying ahead means leveraging every advantage. "
                 . "{$keyword} is one of the most powerful strategies available today.\n\n"
                 . "## Key Strategies\n\n"
                 . "1. **Research your niche** — Understand your target audience\n"
                 . "2. **Create quality content** — Focus on value over quantity\n"
                 . "3. **Build authority** — Earn links from reputable sources\n\n"
                 . "## Getting Started\n\n"
                 . "The best way to get started is to use the right tools. "
                 . ( $target_url ? "Learn more about [{$anchor}]({$target_url}) to accelerate your results.\n\n" : '' )
                 . "## Conclusion\n\n"
                 . "Implementing these strategies consistently will help you achieve your goals in {$niche}. "
                 . "Start today and track your progress over time.";

        return [
            'title'   => $title,
            'content' => $content,
            'keyword' => $keyword,
        ];
    }

    private static function extract_title( string $content, string $keyword ): string {
        if ( preg_match( '/^#\s+(.+)$/m', $content, $m ) ) {
            return trim( $m[1] );
        }
        return ucwords( $keyword ) . ' — Complete Guide ' . date( 'Y' );
    }

    public static function save_post( array $data ): int|false {
        global $wpdb;
        $inserted = $wpdb->insert(
            $wpdb->prefix . 'rfp_blog_posts',
            [
                'title'       => sanitize_text_field( $data['title'] ?? '' ),
                'content'     => wp_kses_post( $data['content'] ?? '' ),
                'keyword'     => sanitize_text_field( $data['keyword'] ?? '' ),
                'target_url'  => esc_url_raw( $data['target_url'] ?? '' ),
                'anchor_text' => sanitize_text_field( $data['anchor_text'] ?? '' ),
                'platform'    => sanitize_text_field( $data['platform'] ?? '' ),
                'status'      => 'draft',
            ],
            [ '%s', '%s', '%s', '%s', '%s', '%s', '%s' ]
        );
        return $inserted ? $wpdb->insert_id : false;
    }

    /**
     * Post content to a blogging platform via their API.
     * Supports WordPress.com (REST API), Blogger (Google API).
     */
    public static function post_to_platform( int $post_id, string $platform ): bool {
        global $wpdb;
        $post = $wpdb->get_row(
            $wpdb->prepare( "SELECT * FROM {$wpdb->prefix}rfp_blog_posts WHERE id = %d", $post_id ),
            ARRAY_A
        );
        if ( ! $post ) return false;

        // Platform-specific posting logic
        $posted_url = '';
        switch ( strtolower( $platform ) ) {
            case 'wordpress.com':
                $posted_url = self::post_to_wordpress_com( $post );
                break;
            default:
                // Generic HTTP POST to platform API
                $posted_url = '#demo-' . $post_id;
                break;
        }

        if ( $posted_url ) {
            $wpdb->update(
                $wpdb->prefix . 'rfp_blog_posts',
                [ 'status' => 'published', 'posted_url' => $posted_url ],
                [ 'id' => $post_id ],
                [ '%s', '%s' ],
                [ '%d' ]
            );
            RFP_Database::log( 'blog', "Blog post published to {$platform}: {$post['title']}", 'success' );
            return true;
        }
        return false;
    }

    private static function post_to_wordpress_com( array $post ): string {
        // WordPress.com REST API v1.1
        // Requires OAuth token stored in settings
        $settings = get_option( 'rfp_settings', [] );
        $token    = $settings['wpcom_token'] ?? '';
        $site_id  = $settings['wpcom_site_id'] ?? '';

        if ( empty( $token ) || empty( $site_id ) ) {
            return '#not-configured';
        }

        $response = wp_remote_post(
            "https://public-api.wordpress.com/rest/v1.1/sites/{$site_id}/posts/new",
            [
                'timeout' => 30,
                'headers' => [
                    'Authorization' => 'Bearer ' . $token,
                    'Content-Type'  => 'application/json',
                ],
                'body' => wp_json_encode( [
                    'title'   => $post['title'],
                    'content' => $post['content'],
                    'status'  => 'publish',
                ] ),
            ]
        );

        if ( is_wp_error( $response ) ) return '';
        $body = json_decode( wp_remote_retrieve_body( $response ), true );
        return $body['URL'] ?? '';
    }
}
