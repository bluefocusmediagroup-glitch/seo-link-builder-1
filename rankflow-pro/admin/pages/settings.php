<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$settings = get_option( 'rfp_settings', [] );
$saved    = isset( $_GET['saved'] );
$active_tab = sanitize_text_field( $_GET['tab'] ?? 'general' );
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">⚙ Settings</h1>
            <p class="rfp-subtitle">Configure RankFlow Pro to your preferences</p>
        </div>
    </div>

    <?php if ( $saved ) : ?>
    <div class="rfp-notice rfp-notice-success" style="margin-bottom:16px;">✅ Settings saved successfully.</div>
    <?php endif; ?>

    <div class="rfp-settings-layout">
        <!-- Settings Sidebar -->
        <div class="rfp-settings-nav">
            <?php
            $tabs = [
                'general'       => [ '⚙', 'General' ],
                'proxies'       => [ '🌐', 'Proxies' ],
                'captcha'       => [ '🛡', 'Captcha' ],
                'api-keys'      => [ '🔑', 'API Keys' ],
                'rate-limits'   => [ '⚡', 'Rate Limits' ],
                'notifications' => [ '🔔', 'Notifications' ],
            ];
            foreach ( $tabs as $slug => [ $icon, $label ] ) : ?>
            <a href="<?php echo esc_url( admin_url( "admin.php?page=rankflow-settings&tab={$slug}" ) ); ?>"
               class="rfp-settings-nav-item <?php echo $active_tab === $slug ? 'rfp-settings-nav-active' : ''; ?>">
                <?php echo $icon; ?> <?php echo esc_html( $label ); ?>
            </a>
            <?php endforeach; ?>
        </div>

        <!-- Settings Content -->
        <div class="rfp-settings-content">
            <form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
                <?php wp_nonce_field( 'rfp_settings_nonce' ); ?>
                <input type="hidden" name="action" value="rfp_save_settings">
                <input type="hidden" name="tab" value="<?php echo esc_attr( $active_tab ); ?>">

                <?php if ( $active_tab === 'general' ) : ?>
                <div class="rfp-card">
                    <h3 class="rfp-card-title">General Settings</h3>
                    <div class="rfp-form-stack">
                        <div class="rfp-settings-section">
                            <h4 class="rfp-settings-section-title">Automation Behavior</h4>
                            <?php
                            $toggles = [
                                [ 'manual_approval', 'Manual Approval Mode', 'Require manual approval before each posting task' ],
                                [ 'drip_feed',       'Drip-Feed by Default', 'Spread links evenly throughout the day' ],
                                [ 'auto_retry',      'Auto-Retry on Failure', 'Automatically retry failed tasks' ],
                            ];
                            foreach ( $toggles as [ $key, $label, $desc ] ) : ?>
                            <div class="rfp-toggle-row">
                                <div>
                                    <strong><?php echo esc_html( $label ); ?></strong>
                                    <p><?php echo esc_html( $desc ); ?></p>
                                </div>
                                <label class="rfp-toggle-switch">
                                    <input type="checkbox" name="<?php echo esc_attr( $key ); ?>" value="1" <?php checked( ! empty( $settings[ $key ] ) ); ?>>
                                    <span class="rfp-toggle-slider"></span>
                                </label>
                            </div>
                            <?php endforeach; ?>
                        </div>
                        <div class="rfp-form-group">
                            <label>Retry Attempts</label>
                            <input type="number" name="retry_attempts" class="rfp-input" style="max-width:100px;"
                                   value="<?php echo (int) ( $settings['retry_attempts'] ?? 3 ); ?>" min="1" max="10">
                            <p class="rfp-field-desc">Number of times to retry a failed task before giving up</p>
                        </div>
                    </div>
                </div>

                <?php elseif ( $active_tab === 'proxies' ) : ?>
                <div class="rfp-card">
                    <h3 class="rfp-card-title">Proxy Manager</h3>
                    <div class="rfp-form-group">
                        <label>Proxy Mode</label>
                        <select name="proxy_mode" class="rfp-input" style="max-width:200px;">
                            <option value="rotating" <?php selected( $settings['proxy_mode'] ?? '', 'rotating' ); ?>>Rotating Proxy</option>
                            <option value="residential" <?php selected( $settings['proxy_mode'] ?? '', 'residential' ); ?>>Residential</option>
                            <option value="none" <?php selected( $settings['proxy_mode'] ?? '', 'none' ); ?>>No Proxy</option>
                        </select>
                    </div>
                    <div class="rfp-form-group">
                        <label>Proxy List (one per line: host:port or host:port:user:pass)</label>
                        <textarea name="proxy_list" class="rfp-input rfp-textarea" rows="8"
                                  placeholder="192.168.1.1:8080&#10;proxy.example.com:3128:user:pass"><?php echo esc_textarea( $settings['proxy_list'] ?? '' ); ?></textarea>
                    </div>
                    <p class="rfp-field-desc">Supports HTTP, HTTPS, SOCKS4, SOCKS5 proxies. Residential proxies recommended for account creation.</p>
                </div>

                <?php elseif ( $active_tab === 'captcha' ) : ?>
                <div class="rfp-card">
                    <h3 class="rfp-card-title">Captcha Solver Configuration</h3>
                    <div class="rfp-form-group">
                        <label>Primary Captcha Service</label>
                        <select name="captcha_service" class="rfp-input" style="max-width:200px;">
                            <option value="2captcha" <?php selected( $settings['captcha_service'] ?? '2captcha', '2captcha' ); ?>>2Captcha</option>
                            <option value="anticaptcha" <?php selected( $settings['captcha_service'] ?? '', 'anticaptcha' ); ?>>Anti-Captcha</option>
                        </select>
                    </div>
                    <div class="rfp-settings-section">
                        <h4 class="rfp-settings-section-title">2Captcha</h4>
                        <div class="rfp-form-group">
                            <label>API Key</label>
                            <input type="password" name="captcha_key" class="rfp-input"
                                   value="<?php echo esc_attr( $settings['captcha_key'] ?? '' ); ?>"
                                   placeholder="Your 2Captcha API key">
                        </div>
                    </div>
                    <div class="rfp-settings-section">
                        <h4 class="rfp-settings-section-title">Anti-Captcha</h4>
                        <div class="rfp-form-group">
                            <label>API Key</label>
                            <input type="password" name="anticaptcha_key" class="rfp-input"
                                   value="<?php echo esc_attr( $settings['anticaptcha_key'] ?? '' ); ?>"
                                   placeholder="Your Anti-Captcha API key">
                        </div>
                    </div>
                </div>

                <?php elseif ( $active_tab === 'api-keys' ) : ?>
                <div class="rfp-card">
                    <h3 class="rfp-card-title">API Integrations</h3>
                    <div class="rfp-settings-section">
                        <h4 class="rfp-settings-section-title">🤖 OpenAI API (Blog Generator)</h4>
                        <div class="rfp-form-group">
                            <label>API Key</label>
                            <input type="password" name="openai_key" class="rfp-input"
                                   value="<?php echo esc_attr( $settings['openai_key'] ?? '' ); ?>"
                                   placeholder="sk-proj-...">
                            <p class="rfp-field-desc">Used for AI-powered blog content generation. Get your key at <a href="https://platform.openai.com" target="_blank">platform.openai.com</a></p>
                        </div>
                    </div>
                    <div class="rfp-settings-section">
                        <h4 class="rfp-settings-section-title">📧 WordPress.com API (Blog Posting)</h4>
                        <div class="rfp-form-grid">
                            <div class="rfp-form-group">
                                <label>OAuth Token</label>
                                <input type="password" name="wpcom_token" class="rfp-input"
                                       value="<?php echo esc_attr( $settings['wpcom_token'] ?? '' ); ?>"
                                       placeholder="WordPress.com OAuth token">
                            </div>
                            <div class="rfp-form-group">
                                <label>Site ID</label>
                                <input type="text" name="wpcom_site_id" class="rfp-input"
                                       value="<?php echo esc_attr( $settings['wpcom_site_id'] ?? '' ); ?>"
                                       placeholder="Your WordPress.com site ID">
                            </div>
                        </div>
                    </div>
                </div>

                <?php elseif ( $active_tab === 'rate-limits' ) : ?>
                <div class="rfp-card">
                    <h3 class="rfp-card-title">Rate Limiting &amp; Safety Controls</h3>
                    <div class="rfp-notice rfp-notice-warning" style="margin-bottom:20px;">
                        ⚠ Aggressive link building can trigger Google penalties. Keep daily limits reasonable and use drip-feed mode for best results.
                    </div>
                    <div class="rfp-form-stack">
                        <div class="rfp-form-group">
                            <label>Max Daily Backlinks</label>
                            <div style="display:flex;gap:12px;align-items:center;">
                                <input type="range" name="max_daily_links" min="1" max="500"
                                       value="<?php echo (int) ( $settings['max_daily_links'] ?? 100 ); ?>"
                                       style="flex:1;accent-color:#3b82f6;"
                                       oninput="document.getElementById('rfp-max-daily-val').textContent=this.value">
                                <input type="number" id="rfp-max-daily-num" class="rfp-input" style="width:80px;"
                                       value="<?php echo (int) ( $settings['max_daily_links'] ?? 100 ); ?>" min="1" max="500">
                            </div>
                            <p class="rfp-field-desc">Recommended: 50–100/day for safe link velocity</p>
                        </div>
                        <div class="rfp-form-group">
                            <label>Velocity Warning Threshold</label>
                            <div style="display:flex;gap:12px;align-items:center;">
                                <input type="range" name="velocity_warning" min="1" max="500"
                                       value="<?php echo (int) ( $settings['velocity_warning'] ?? 80 ); ?>"
                                       style="flex:1;accent-color:#f59e0b;">
                                <input type="number" class="rfp-input" style="width:80px;"
                                       value="<?php echo (int) ( $settings['velocity_warning'] ?? 80 ); ?>" min="1" max="500">
                            </div>
                            <p class="rfp-field-desc">Show warning when daily links exceed this number</p>
                        </div>
                    </div>
                </div>

                <?php elseif ( $active_tab === 'notifications' ) : ?>
                <div class="rfp-card">
                    <h3 class="rfp-card-title">Notification Preferences</h3>
                    <div class="rfp-form-stack">
                        <?php
                        $notif_toggles = [
                            [ 'email_notifications',   'Email Notifications',          'Receive daily summary reports via email' ],
                            [ 'desktop_notifications', 'Desktop Notifications',        'Show system notifications for important events' ],
                            [ 'notify_on_error',       'Notify on Errors',             'Alert when tasks fail or encounter errors' ],
                            [ 'notify_on_complete',    'Notify on Campaign Complete',  'Alert when a campaign finishes all tasks' ],
                        ];
                        foreach ( $notif_toggles as [ $key, $label, $desc ] ) : ?>
                        <div class="rfp-toggle-row rfp-toggle-row-card">
                            <div>
                                <strong><?php echo esc_html( $label ); ?></strong>
                                <p><?php echo esc_html( $desc ); ?></p>
                            </div>
                            <label class="rfp-toggle-switch">
                                <input type="checkbox" name="<?php echo esc_attr( $key ); ?>" value="1" <?php checked( ! empty( $settings[ $key ] ) ); ?>>
                                <span class="rfp-toggle-slider"></span>
                            </label>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                <?php endif; ?>

                <div style="margin-top:16px;">
                    <button type="submit" class="rfp-btn rfp-btn-primary">💾 Save Settings</button>
                </div>
            </form>
        </div>
    </div>
</div>
