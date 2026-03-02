<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$search = sanitize_text_field( $_GET['search'] ?? '' );
$status = sanitize_text_field( $_GET['status'] ?? '' );
$emails = RFP_Emails::get_all( [ 'search' => $search, 'status' => $status ] );
$stats  = RFP_Emails::get_stats();
$settings = get_option( 'rfp_settings', [] );
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">📧 Email Accounts</h1>
            <p class="rfp-subtitle">Manage auto-generated email accounts for site registrations</p>
        </div>
        <div class="rfp-header-actions">
            <button class="rfp-btn rfp-btn-secondary" id="rfp-export-emails">⬇ Export</button>
            <button class="rfp-btn rfp-btn-secondary" id="rfp-add-email-btn">+ Add Manual</button>
        </div>
    </div>

    <!-- Stats -->
    <div class="rfp-grid rfp-grid-4" style="margin-bottom:20px;">
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo $stats['total']; ?></div>
                <div class="rfp-stat-label">Total Accounts</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#10b981;"><?php echo $stats['active']; ?></div>
                <div class="rfp-stat-label">Active</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#8b5cf6;"><?php echo $stats['verified']; ?></div>
                <div class="rfp-stat-label">Verified</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#ef4444;"><?php echo $stats['banned']; ?></div>
                <div class="rfp-stat-label">Banned</div>
            </div>
        </div>
    </div>

    <!-- Auto-Generate Panel -->
    <div class="rfp-card" style="margin-bottom:20px;border-color:rgba(59,130,246,.3);">
        <h3 class="rfp-card-title">Auto-Generate Email Accounts</h3>
        <div class="rfp-form-inline">
            <div class="rfp-form-group">
                <label>Number of Accounts</label>
                <input type="number" id="rfp-gen-count" class="rfp-input" value="5" min="1" max="50" style="width:100px;">
            </div>
            <div class="rfp-form-group">
                <label>Email Provider</label>
                <select id="rfp-gen-provider" class="rfp-input" style="width:180px;">
                    <option value="temp">Temp Mail (instant)</option>
                    <option value="gmail">Gmail (via API)</option>
                    <option value="outlook">Outlook</option>
                    <option value="yahoo">Yahoo</option>
                </select>
            </div>
            <div class="rfp-form-group">
                <label>Captcha Solving</label>
                <select class="rfp-input" style="width:160px;">
                    <option>2Captcha (auto)</option>
                    <option>Anti-Captcha</option>
                    <option>Manual</option>
                </select>
            </div>
            <div class="rfp-form-group">
                <label>Use Proxy</label>
                <select class="rfp-input" style="width:150px;">
                    <option>Rotating Proxy</option>
                    <option>Residential</option>
                    <option>No Proxy</option>
                </select>
            </div>
            <div class="rfp-form-group rfp-form-group-end">
                <label>&nbsp;</label>
                <button class="rfp-btn rfp-btn-primary" id="rfp-generate-emails">
                    ⚡ Generate Accounts
                </button>
            </div>
        </div>
        <div id="rfp-gen-progress" style="display:none;margin-top:14px;">
            <div class="rfp-progress-label-row">
                <span>Creating accounts...</span>
                <span id="rfp-gen-pct" style="color:#3b82f6;">0%</span>
            </div>
            <div class="rfp-progress-bar" style="height:8px;">
                <div class="rfp-progress-fill" id="rfp-gen-fill" style="width:0%;"></div>
            </div>
            <div style="display:flex;gap:16px;margin-top:6px;font-size:12px;color:#64748b;">
                <span>● Filling registration form</span>
                <span>● Solving captcha</span>
                <span>● Verifying email</span>
            </div>
        </div>
    </div>

    <!-- Filters -->
    <form method="get" class="rfp-filters">
        <input type="hidden" name="page" value="rankflow-emails">
        <input type="text" name="search" class="rfp-input rfp-filter-search" placeholder="Search emails..." value="<?php echo esc_attr( $search ); ?>">
        <select name="status" class="rfp-input rfp-filter-select">
            <option value="">All Status</option>
            <option value="active" <?php selected( $status, 'active' ); ?>>Active</option>
            <option value="pending" <?php selected( $status, 'pending' ); ?>>Pending</option>
            <option value="banned" <?php selected( $status, 'banned' ); ?>>Banned</option>
        </select>
        <button type="submit" class="rfp-btn rfp-btn-secondary">🔍 Filter</button>
    </form>

    <!-- Table -->
    <div class="rfp-table-wrap">
        <table class="rfp-table">
            <thead>
                <tr>
                    <th>Email Address</th>
                    <th>Password</th>
                    <th>Provider</th>
                    <th>Used For</th>
                    <th>Verified</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody id="rfp-emails-tbody">
                <?php if ( empty( $emails ) ) : ?>
                <tr><td colspan="8" class="rfp-empty">No email accounts yet. Click <strong>Auto-Generate</strong> to create some.</td></tr>
                <?php else : ?>
                <?php foreach ( $emails as $email ) :
                    $decrypted = RFP_Emails::decrypt( $email['password'] );
                    $provider_colors = [ 'Gmail' => '#ef4444', 'Outlook' => '#3b82f6', 'Yahoo' => '#8b5cf6', 'ProtonMail' => '#10b981' ];
                    $p_color = $provider_colors[ $email['provider'] ] ?? '#3b82f6';
                ?>
                <tr>
                    <td>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <span>📧</span>
                            <code style="font-size:13px;"><?php echo esc_html( $email['email'] ); ?></code>
                        </div>
                    </td>
                    <td>
                        <div class="rfp-password-cell">
                            <code class="rfp-password-masked" data-pass="<?php echo esc_attr( $decrypted ); ?>">••••••••••</code>
                            <button class="rfp-btn-icon rfp-toggle-pass" title="Show/Hide">👁</button>
                            <button class="rfp-btn-icon rfp-copy-pass" data-pass="<?php echo esc_attr( $decrypted ); ?>" title="Copy">📋</button>
                        </div>
                    </td>
                    <td><strong style="color:<?php echo esc_attr( $p_color ); ?>;"><?php echo esc_html( $email['provider'] ); ?></strong></td>
                    <td style="font-size:12px;color:#64748b;"><?php echo esc_html( $email['used_for'] ?: 'Not assigned' ); ?></td>
                    <td><?php echo $email['verified'] ? '✅' : '⏳'; ?></td>
                    <td><?php RFP_Admin::badge( $email['status'], $email['status'] === 'active' ? 'success' : ( $email['status'] === 'banned' ? 'danger' : 'warning' ) ); ?></td>
                    <td style="font-size:12px;color:#64748b;"><?php echo esc_html( date( 'M j, Y', strtotime( $email['created_at'] ) ) ); ?></td>
                    <td>
                        <button class="rfp-btn rfp-btn-danger rfp-btn-xs rfp-delete-email" data-id="<?php echo (int) $email['id']; ?>">🗑</button>
                    </td>
                </tr>
                <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>

    <!-- Captcha Status -->
    <div class="rfp-grid rfp-grid-2" style="margin-top:20px;">
        <div class="rfp-card">
            <h3 class="rfp-card-title">Captcha Solver Status</h3>
            <?php
            $captcha_key = $settings['captcha_key'] ?? '';
            $anti_key    = $settings['anticaptcha_key'] ?? '';
            $solvers = [
                [ '2Captcha',         ! empty( $captcha_key ), 'active' ],
                [ 'Anti-Captcha',     ! empty( $anti_key ),    'active' ],
                [ 'Built-in ML (Beta)', false,                 'beta' ],
            ];
            foreach ( $solvers as [ $name, $configured, $status ] ) : ?>
            <div class="rfp-solver-row">
                <div class="rfp-solver-dot" style="background:<?php echo $configured ? '#10b981' : '#f59e0b'; ?>;"></div>
                <span class="rfp-solver-name"><?php echo esc_html( $name ); ?></span>
                <?php RFP_Admin::badge( $configured ? 'Active' : 'Not Configured', $configured ? 'success' : 'warning' ); ?>
                <?php if ( $status === 'beta' ) RFP_Admin::badge( 'Beta', 'purple' ); ?>
            </div>
            <?php endforeach; ?>
            <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-settings' ) ); ?>" class="rfp-btn rfp-btn-secondary rfp-btn-full" style="margin-top:12px;">
                ⚙ Configure Captcha APIs
            </a>
        </div>
        <div class="rfp-card">
            <h3 class="rfp-card-title">Account Creation Stats</h3>
            <?php
            $total = $stats['total'];
            $verified = $stats['verified'];
            $active = $stats['active'];
            $success_rate = $total > 0 ? round( ( $verified / $total ) * 100, 1 ) : 0;
            ?>
            <div class="rfp-stats-list">
                <div class="rfp-stats-row">
                    <span>Success Rate</span>
                    <strong style="color:#10b981;"><?php echo $success_rate; ?>%</strong>
                </div>
                <div class="rfp-stats-row">
                    <span>Verified Accounts</span>
                    <strong style="color:#3b82f6;"><?php echo $verified; ?></strong>
                </div>
                <div class="rfp-stats-row">
                    <span>Active Accounts</span>
                    <strong style="color:#8b5cf6;"><?php echo $active; ?></strong>
                </div>
                <div class="rfp-stats-row">
                    <span>Banned Accounts</span>
                    <strong style="color:#ef4444;"><?php echo $stats['banned']; ?></strong>
                </div>
            </div>
        </div>
    </div>
</div>
