<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$schedules = RFP_Scheduler::get_all();
$stats     = RFP_Scheduler::get_stats();
$settings  = get_option( 'rfp_settings', [] );
$max_daily = (int) ( $settings['max_daily_links'] ?? 100 );
$days_of_week = [ 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun' ];
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">📅 Scheduler</h1>
            <p class="rfp-subtitle">Automate and schedule your SEO tasks</p>
        </div>
        <button class="rfp-btn rfp-btn-primary" id="rfp-new-schedule-btn">+ New Schedule</button>
    </div>

    <!-- Stats -->
    <div class="rfp-grid rfp-grid-4" style="margin-bottom:20px;">
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#10b981;"><?php echo $stats['active']; ?></div>
                <div class="rfp-stat-label">Active Schedules</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo $stats['total_limit']; ?></div>
                <div class="rfp-stat-label">Daily Link Limit</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#8b5cf6;"><?php echo count( $schedules ); ?></div>
                <div class="rfp-stat-label">Total Schedules</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#f59e0b;"><?php echo $max_daily; ?></div>
                <div class="rfp-stat-label">Max Daily Limit</div>
            </div>
        </div>
    </div>

    <!-- Rate Limit Warning -->
    <?php if ( $stats['total_limit'] > $max_daily ) : ?>
    <div class="rfp-notice rfp-notice-warning" style="margin-bottom:16px;">
        ⚠ <strong>Rate Limit Advisory:</strong> You have <?php echo $stats['total_limit']; ?> daily links scheduled.
        Recommended max is <?php echo $max_daily; ?>/day for safe link velocity.
        <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-settings' ) ); ?>">Adjust limits →</a>
    </div>
    <?php endif; ?>

    <!-- New Schedule Form -->
    <div class="rfp-card" id="rfp-new-schedule-form" style="display:none;margin-bottom:16px;border-color:rgba(59,130,246,.4);">
        <h3 class="rfp-card-title">New Scheduled Task</h3>
        <div class="rfp-form-grid">
            <div class="rfp-form-group">
                <label>Task Name</label>
                <input type="text" id="rfp-sched-name" class="rfp-input" placeholder="e.g. Daily Bookmarks">
            </div>
            <div class="rfp-form-group">
                <label>Task Type</label>
                <select id="rfp-sched-type" class="rfp-input">
                    <option value="backlinks">Backlink Posting</option>
                    <option value="blog">Blog Post</option>
                    <option value="email">Email Creation</option>
                    <option value="scrape">Site Scraping</option>
                </select>
            </div>
            <div class="rfp-form-group">
                <label>Run Time</label>
                <input type="time" id="rfp-sched-time" class="rfp-input" value="09:00">
            </div>
            <div class="rfp-form-group">
                <label>Daily Limit</label>
                <input type="number" id="rfp-sched-limit" class="rfp-input" value="50" min="1" max="500">
            </div>
        </div>
        <div class="rfp-form-group">
            <label>Run Days</label>
            <div class="rfp-day-selector" id="rfp-day-selector">
                <?php foreach ( $days_of_week as $day ) : ?>
                <button type="button" class="rfp-day-btn rfp-day-active" data-day="<?php echo esc_attr( $day ); ?>">
                    <?php echo esc_html( $day[0] ); ?>
                </button>
                <?php endforeach; ?>
            </div>
        </div>
        <div class="rfp-form-group rfp-toggle-row">
            <label class="rfp-toggle-label">
                <span class="rfp-toggle-switch">
                    <input type="checkbox" id="rfp-sched-drip" checked>
                    <span class="rfp-toggle-slider"></span>
                </span>
                <div>
                    <strong>Drip-Feed Mode</strong>
                    <p>Spread links evenly throughout the day</p>
                </div>
            </label>
        </div>
        <div class="rfp-form-actions">
            <button class="rfp-btn rfp-btn-primary" id="rfp-save-schedule">⚡ Save Schedule</button>
            <button class="rfp-btn rfp-btn-secondary" id="rfp-cancel-schedule">Cancel</button>
        </div>
    </div>

    <!-- Schedule List -->
    <div id="rfp-schedules-list">
        <?php if ( empty( $schedules ) ) : ?>
        <div class="rfp-card rfp-empty-state">
            <p>No schedules yet. Click <strong>+ New Schedule</strong> to automate your tasks.</p>
        </div>
        <?php else : ?>
        <?php foreach ( $schedules as $sched ) :
            $sched_days = explode( ',', $sched['run_days'] );
            $type_icons = [ 'backlinks' => '🔗', 'blog' => '📝', 'email' => '📧', 'scrape' => '🌐' ];
            $type_badge = [ 'backlinks' => 'blue', 'blog' => 'purple', 'email' => 'success', 'scrape' => 'warning' ];
        ?>
        <div class="rfp-card rfp-schedule-card" data-id="<?php echo (int) $sched['id']; ?>">
            <div class="rfp-schedule-row">
                <div class="rfp-schedule-icon" style="background:<?php echo $sched['status'] === 'active' ? 'rgba(59,130,246,.1)' : 'rgba(42,51,80,.5)'; ?>">
                    <?php echo $type_icons[ $sched['task_type'] ] ?? '⚙'; ?>
                </div>
                <div class="rfp-schedule-info">
                    <div class="rfp-schedule-title-row">
                        <strong><?php echo esc_html( $sched['name'] ); ?></strong>
                        <?php RFP_Admin::badge( $sched['task_type'], $type_badge[ $sched['task_type'] ] ?? 'blue' ); ?>
                        <?php RFP_Admin::badge( $sched['status'], $sched['status'] === 'active' ? 'success' : 'warning' ); ?>
                    </div>
                    <div class="rfp-schedule-meta">
                        <span>⏰ <?php echo esc_html( $sched['run_time'] ); ?></span>
                        <span>Limit: <?php echo (int) $sched['daily_limit']; ?>/day</span>
                        <?php if ( $sched['next_run'] ) : ?>
                        <span>Next: <?php echo esc_html( date( 'M j H:i', strtotime( $sched['next_run'] ) ) ); ?></span>
                        <?php endif; ?>
                        <?php if ( $sched['drip_feed'] ) : ?>
                        <span class="rfp-badge rfp-badge-blue">Drip-Feed</span>
                        <?php endif; ?>
                    </div>
                </div>
                <div class="rfp-day-pills">
                    <?php foreach ( $days_of_week as $day ) : ?>
                    <div class="rfp-day-pill <?php echo in_array( $day, $sched_days, true ) ? 'rfp-day-pill-active' : ''; ?>">
                        <?php echo esc_html( $day[0] ); ?>
                    </div>
                    <?php endforeach; ?>
                </div>
                <div class="rfp-schedule-actions">
                    <?php if ( $sched['status'] === 'active' ) : ?>
                    <button class="rfp-btn rfp-btn-secondary rfp-btn-sm rfp-pause-schedule" data-id="<?php echo (int) $sched['id']; ?>">⏸</button>
                    <?php else : ?>
                    <button class="rfp-btn rfp-btn-primary rfp-btn-sm rfp-start-schedule" data-id="<?php echo (int) $sched['id']; ?>">▶</button>
                    <?php endif; ?>
                    <button class="rfp-btn rfp-btn-danger rfp-btn-sm rfp-delete-schedule" data-id="<?php echo (int) $sched['id']; ?>">🗑</button>
                </div>
            </div>
        </div>
        <?php endforeach; ?>
        <?php endif; ?>
    </div>
</div>
