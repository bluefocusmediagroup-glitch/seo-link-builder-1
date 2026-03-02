<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$bl_stats  = RFP_Backlinks::get_stats();
$c_stats   = RFP_Campaigns::get_stats();
$e_stats   = RFP_Emails::get_stats();
$s_stats   = RFP_Scraper::get_stats();
$campaigns = RFP_Campaigns::get_all( [ 'status' => 'active' ] );
global $wpdb;
$activity = $wpdb->get_results(
    "SELECT * FROM {$wpdb->prefix}rfp_activity ORDER BY created_at DESC LIMIT 15",
    ARRAY_A
) ?: [];
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">
                <span class="rfp-logo-icon">⚡</span> RankFlow Pro
            </h1>
            <p class="rfp-subtitle">Personal SEO Automation Dashboard</p>
        </div>
        <div class="rfp-header-actions">
            <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-campaigns' ) ); ?>" class="rfp-btn rfp-btn-primary">
                ⚡ Run All Campaigns
            </a>
        </div>
    </div>

    <!-- Stat Cards -->
    <div class="rfp-grid rfp-grid-4">
        <div class="rfp-stat-card">
            <div class="rfp-stat-icon" style="background:rgba(59,130,246,.15);">🔗</div>
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo number_format( $bl_stats['total'] ); ?></div>
                <div class="rfp-stat-label">Total Backlinks</div>
                <div class="rfp-stat-change rfp-up">↑ <?php echo $bl_stats['indexed']; ?> indexed</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-icon" style="background:rgba(139,92,246,.15);">🎯</div>
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#8b5cf6;"><?php echo $c_stats['active']; ?></div>
                <div class="rfp-stat-label">Active Campaigns</div>
                <div class="rfp-stat-change rfp-up">↑ <?php echo $c_stats['total']; ?> total</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-icon" style="background:rgba(16,185,129,.15);">📈</div>
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#10b981;"><?php echo $bl_stats['index_rate']; ?>%</div>
                <div class="rfp-stat-label">Index Rate</div>
                <div class="rfp-stat-change rfp-up">↑ <?php echo $bl_stats['indexed']; ?> indexed</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-icon" style="background:rgba(245,158,11,.15);">📧</div>
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#f59e0b;"><?php echo $e_stats['total']; ?></div>
                <div class="rfp-stat-label">Email Accounts</div>
                <div class="rfp-stat-change rfp-up">↑ <?php echo $e_stats['active']; ?> active</div>
            </div>
        </div>
    </div>

    <!-- Charts Row -->
    <div class="rfp-grid rfp-grid-2" style="margin-top:20px;">
        <div class="rfp-card">
            <h3 class="rfp-card-title">Backlink Growth (Last 8 Weeks)</h3>
            <canvas id="rfp-backlink-chart" height="200"></canvas>
        </div>
        <div class="rfp-card">
            <h3 class="rfp-card-title">Link Type Distribution</h3>
            <canvas id="rfp-type-chart" height="200"></canvas>
        </div>
    </div>

    <!-- Campaigns + Activity -->
    <div class="rfp-grid rfp-grid-2" style="margin-top:20px;">
        <!-- Active Campaigns -->
        <div class="rfp-card">
            <div class="rfp-card-header">
                <h3 class="rfp-card-title">Active Campaigns</h3>
                <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-campaigns' ) ); ?>" class="rfp-link">View all →</a>
            </div>
            <?php if ( empty( $campaigns ) ) : ?>
                <p class="rfp-empty">No active campaigns. <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-campaigns' ) ); ?>">Create one →</a></p>
            <?php else : ?>
                <?php foreach ( array_slice( $campaigns, 0, 5 ) as $c ) : ?>
                <div class="rfp-campaign-row">
                    <div class="rfp-campaign-info">
                        <span class="rfp-campaign-name"><?php echo esc_html( $c['name'] ); ?></span>
                        <?php RFP_Admin::badge( $c['status'], $c['status'] === 'active' ? 'success' : 'warning' ); ?>
                    </div>
                    <div class="rfp-campaign-meta">
                        <span><?php echo esc_html( $c['target_url'] ); ?></span>
                    </div>
                    <?php RFP_Admin::progress_bar( (int) $c['progress'] ); ?>
                    <div class="rfp-progress-label"><?php echo (int) $c['progress']; ?>% complete</div>
                </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>

        <!-- Recent Activity -->
        <div class="rfp-card">
            <div class="rfp-card-header">
                <h3 class="rfp-card-title">Recent Activity</h3>
                <span class="rfp-badge rfp-badge-blue">Live</span>
            </div>
            <div class="rfp-activity-list" id="rfp-activity-feed">
                <?php if ( empty( $activity ) ) : ?>
                    <p class="rfp-empty">No activity yet. Start a campaign to see logs here.</p>
                <?php else : ?>
                    <?php foreach ( $activity as $item ) : ?>
                    <div class="rfp-activity-item rfp-activity-<?php echo esc_attr( $item['status'] ); ?>">
                        <span class="rfp-activity-dot"></span>
                        <span class="rfp-activity-msg"><?php echo esc_html( $item['message'] ); ?></span>
                        <span class="rfp-activity-time"><?php echo esc_html( human_time_diff( strtotime( $item['created_at'] ), current_time( 'timestamp' ) ) . ' ago' ); ?></span>
                    </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
        </div>
    </div>

    <!-- Quick Stats Row -->
    <div class="rfp-grid rfp-grid-4" style="margin-top:20px;">
        <div class="rfp-mini-stat">
            <span class="rfp-mini-icon">📧</span>
            <div>
                <div class="rfp-mini-value"><?php echo $e_stats['total']; ?></div>
                <div class="rfp-mini-label">Emails Created</div>
            </div>
        </div>
        <div class="rfp-mini-stat">
            <span class="rfp-mini-icon">✅</span>
            <div>
                <div class="rfp-mini-value"><?php echo $e_stats['verified']; ?></div>
                <div class="rfp-mini-label">Verified Accounts</div>
            </div>
        </div>
        <div class="rfp-mini-stat">
            <span class="rfp-mini-icon">🌐</span>
            <div>
                <div class="rfp-mini-value"><?php echo $s_stats['total']; ?></div>
                <div class="rfp-mini-label">Sites Scraped</div>
            </div>
        </div>
        <div class="rfp-mini-stat">
            <span class="rfp-mini-icon">📝</span>
            <div>
                <?php
                $blog_count = (int) $wpdb->get_var( "SELECT COUNT(*) FROM {$wpdb->prefix}rfp_blog_posts WHERE status='published'" );
                ?>
                <div class="rfp-mini-value"><?php echo $blog_count; ?></div>
                <div class="rfp-mini-label">Blog Posts</div>
            </div>
        </div>
    </div>
</div>
