<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$posts    = RFP_Blog_Generator::get_posts();
$settings = get_option( 'rfp_settings', [] );
$has_ai   = ! empty( $settings['openai_key'] );
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">📝 Blog Generator</h1>
            <p class="rfp-subtitle">AI-powered blog content creation and auto-posting</p>
        </div>
    </div>

    <!-- Tabs -->
    <div class="rfp-tabs">
        <button class="rfp-tab rfp-tab-active" data-tab="generate">✨ Generate</button>
        <button class="rfp-tab" data-tab="posts">📄 Recent Posts</button>
        <button class="rfp-tab" data-tab="platforms">🌐 Platforms</button>
    </div>

    <!-- Generate Tab -->
    <div class="rfp-tab-content rfp-tab-active" id="rfp-tab-generate">
        <div class="rfp-grid rfp-grid-2">
            <!-- Form -->
            <div class="rfp-card">
                <h3 class="rfp-card-title">Content Settings</h3>
                <?php if ( ! $has_ai ) : ?>
                <div class="rfp-notice rfp-notice-warning">
                    ⚠ OpenAI API key not configured. Content will use built-in templates.
                    <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-settings' ) ); ?>">Configure →</a>
                </div>
                <?php endif; ?>
                <div class="rfp-form-stack">
                    <div class="rfp-form-group">
                        <label>Target Keyword / Topic</label>
                        <input type="text" id="rfp-blog-keyword" class="rfp-input" placeholder="e.g. best SEO tools 2026">
                    </div>
                    <div class="rfp-form-group">
                        <label>Niche / Category</label>
                        <select id="rfp-blog-niche" class="rfp-input">
                            <option>SEO &amp; Digital Marketing</option>
                            <option>Technology &amp; Software</option>
                            <option>Health &amp; Wellness</option>
                            <option>Finance &amp; Business</option>
                            <option>Travel &amp; Lifestyle</option>
                            <option>E-commerce</option>
                        </select>
                    </div>
                    <div class="rfp-form-grid">
                        <div class="rfp-form-group">
                            <label>Word Count</label>
                            <select id="rfp-blog-words" class="rfp-input">
                                <option value="400">400 words</option>
                                <option value="600">600 words</option>
                                <option value="800" selected>800 words</option>
                                <option value="1200">1200 words</option>
                                <option value="2000">2000 words</option>
                            </select>
                        </div>
                        <div class="rfp-form-group">
                            <label>Writing Tone</label>
                            <select id="rfp-blog-tone" class="rfp-input">
                                <option value="professional">Professional</option>
                                <option value="casual">Casual</option>
                                <option value="informative">Informative</option>
                                <option value="persuasive">Persuasive</option>
                            </select>
                        </div>
                    </div>
                    <div class="rfp-form-group">
                        <label>Target URL (for backlink)</label>
                        <input type="url" id="rfp-blog-url" class="rfp-input" placeholder="https://yoursite.com/page">
                    </div>
                    <div class="rfp-form-group">
                        <label>Anchor Text</label>
                        <input type="text" id="rfp-blog-anchor" class="rfp-input" placeholder="e.g. best SEO automation tool">
                    </div>
                    <div class="rfp-form-group">
                        <label>Post To Platforms</label>
                        <div class="rfp-platform-checkboxes">
                            <?php foreach ( [ 'WordPress.com', 'Blogger.com', 'Tumblr.com', 'Weebly.com' ] as $p ) : ?>
                            <label class="rfp-platform-check">
                                <input type="checkbox" name="platforms[]" value="<?php echo esc_attr( $p ); ?>" checked>
                                <?php echo esc_html( $p ); ?>
                            </label>
                            <?php endforeach; ?>
                        </div>
                    </div>
                    <button class="rfp-btn rfp-btn-primary rfp-btn-full" id="rfp-generate-blog">
                        ⚡ Generate &amp; Post
                    </button>
                </div>
            </div>

            <!-- Preview -->
            <div class="rfp-card">
                <div class="rfp-card-header">
                    <h3 class="rfp-card-title">Content Preview</h3>
                    <div id="rfp-blog-preview-actions" style="display:none;">
                        <button class="rfp-btn rfp-btn-secondary rfp-btn-sm" id="rfp-copy-blog">📋 Copy</button>
                        <button class="rfp-btn rfp-btn-primary rfp-btn-sm" id="rfp-post-blog">📤 Post Now</button>
                    </div>
                </div>
                <div id="rfp-blog-preview" class="rfp-blog-preview">
                    <div class="rfp-preview-empty">
                        <span style="font-size:40px;">📝</span>
                        <p>Fill in the form and click Generate</p>
                    </div>
                </div>
                <div id="rfp-blog-ready-notice" style="display:none;" class="rfp-notice rfp-notice-success">
                    ✅ Content ready to post
                </div>
            </div>
        </div>
    </div>

    <!-- Posts Tab -->
    <div class="rfp-tab-content" id="rfp-tab-posts">
        <div class="rfp-table-wrap">
            <table class="rfp-table">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Platform</th>
                        <th>Status</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if ( empty( $posts ) ) : ?>
                    <tr><td colspan="5" class="rfp-empty">No blog posts yet.</td></tr>
                    <?php else : ?>
                    <?php foreach ( $posts as $post ) : ?>
                    <tr>
                        <td><strong><?php echo esc_html( $post['title'] ); ?></strong></td>
                        <td><?php echo esc_html( $post['platform'] ); ?></td>
                        <td><?php RFP_Admin::badge( $post['status'], $post['status'] === 'published' ? 'success' : 'warning' ); ?></td>
                        <td style="font-size:12px;color:#64748b;"><?php echo esc_html( date( 'M j, Y', strtotime( $post['created_at'] ) ) ); ?></td>
                        <td>
                            <?php if ( $post['posted_url'] ) : ?>
                            <a href="<?php echo esc_url( $post['posted_url'] ); ?>" target="_blank" class="rfp-btn rfp-btn-secondary rfp-btn-xs">↗ View</a>
                            <?php endif; ?>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Platforms Tab -->
    <div class="rfp-tab-content" id="rfp-tab-platforms">
        <div class="rfp-grid rfp-grid-3">
            <?php
            $platforms = [
                [ 'WordPress.com', '🌐', 'connected' ],
                [ 'Blogger.com',   '📝', 'connected' ],
                [ 'Tumblr.com',    '🎨', 'connected' ],
                [ 'Medium.com',    '📖', 'disconnected' ],
                [ 'Weebly.com',    '🔧', 'connected' ],
                [ 'Wix.com',       '✨', 'disconnected' ],
            ];
            foreach ( $platforms as [ $name, $icon, $status ] ) :
            ?>
            <div class="rfp-card rfp-platform-card" style="border-color:<?php echo $status === 'connected' ? 'rgba(16,185,129,.3)' : 'var(--rfp-border)'; ?>">
                <div class="rfp-platform-header">
                    <span style="font-size:28px;"><?php echo $icon; ?></span>
                    <div>
                        <strong><?php echo esc_html( $name ); ?></strong>
                        <?php RFP_Admin::badge( $status, $status === 'connected' ? 'success' : 'danger' ); ?>
                    </div>
                </div>
                <button class="rfp-btn <?php echo $status === 'connected' ? 'rfp-btn-secondary' : 'rfp-btn-primary'; ?> rfp-btn-full" style="margin-top:12px;">
                    <?php echo $status === 'connected' ? '⚙ Manage' : '+ Connect'; ?>
                </button>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</div>
