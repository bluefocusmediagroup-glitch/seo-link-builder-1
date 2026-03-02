<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$bl_stats = RFP_Backlinks::get_stats();
$e_stats  = RFP_Emails::get_stats();
$c_stats  = RFP_Campaigns::get_stats();
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">📊 Reports &amp; Analytics</h1>
            <p class="rfp-subtitle">Track your SEO performance and campaign results</p>
        </div>
        <div class="rfp-header-actions">
            <select class="rfp-input" id="rfp-date-range" style="width:140px;">
                <option value="7">Last 7 days</option>
                <option value="30" selected>Last 30 days</option>
                <option value="90">Last 90 days</option>
            </select>
            <button class="rfp-btn rfp-btn-secondary" id="rfp-export-report">⬇ Export PDF</button>
        </div>
    </div>

    <!-- Tabs -->
    <div class="rfp-tabs">
        <button class="rfp-tab rfp-tab-active" data-tab="overview">Overview</button>
        <button class="rfp-tab" data-tab="rankings">Rankings</button>
        <button class="rfp-tab" data-tab="backlinks">Backlinks</button>
        <button class="rfp-tab" data-tab="emails">Emails</button>
    </div>

    <!-- Overview Tab -->
    <div class="rfp-tab-content rfp-tab-active" id="rfp-tab-overview">
        <!-- KPI Cards -->
        <div class="rfp-grid rfp-grid-4" style="margin-bottom:20px;">
            <div class="rfp-stat-card">
                <div class="rfp-stat-body">
                    <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo number_format( $bl_stats['total'] ); ?></div>
                    <div class="rfp-stat-label">Total Backlinks</div>
                    <div class="rfp-stat-change rfp-up">↑ <?php echo $bl_stats['indexed']; ?> indexed</div>
                </div>
            </div>
            <div class="rfp-stat-card">
                <div class="rfp-stat-body">
                    <div class="rfp-stat-value" style="color:#10b981;"><?php echo $bl_stats['index_rate']; ?>%</div>
                    <div class="rfp-stat-label">Index Rate</div>
                    <div class="rfp-stat-change rfp-up">↑ improving</div>
                </div>
            </div>
            <div class="rfp-stat-card">
                <div class="rfp-stat-body">
                    <div class="rfp-stat-value" style="color:#8b5cf6;"><?php echo $c_stats['active']; ?></div>
                    <div class="rfp-stat-label">Active Campaigns</div>
                    <div class="rfp-stat-change rfp-up">↑ <?php echo $c_stats['total']; ?> total</div>
                </div>
            </div>
            <div class="rfp-stat-card">
                <div class="rfp-stat-body">
                    <div class="rfp-stat-value" style="color:#f59e0b;"><?php echo $e_stats['total']; ?></div>
                    <div class="rfp-stat-label">Email Accounts</div>
                    <div class="rfp-stat-change rfp-up">↑ <?php echo $e_stats['verified']; ?> verified</div>
                </div>
            </div>
        </div>

        <!-- Charts -->
        <div class="rfp-grid rfp-grid-2">
            <div class="rfp-card">
                <h3 class="rfp-card-title">Backlink Growth (Weekly)</h3>
                <canvas id="rfp-report-backlink-chart" height="220"></canvas>
            </div>
            <div class="rfp-card">
                <h3 class="rfp-card-title">Link Type Distribution</h3>
                <canvas id="rfp-report-type-chart" height="220"></canvas>
            </div>
        </div>
    </div>

    <!-- Rankings Tab -->
    <div class="rfp-tab-content" id="rfp-tab-rankings">
        <div class="rfp-card" style="margin-bottom:16px;">
            <h3 class="rfp-card-title">Keyword Ranking History</h3>
            <canvas id="rfp-ranking-chart" height="250"></canvas>
        </div>
        <div class="rfp-table-wrap">
            <table class="rfp-table">
                <thead>
                    <tr>
                        <th>Keyword</th>
                        <th>Current Rank</th>
                        <th>Previous</th>
                        <th>Change</th>
                        <th>Volume/mo</th>
                        <th>URL</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                    // Sample keyword data — in production, pull from rank tracking API
                    $keywords = [
                        [ 'best SEO tools 2026',        8,  15, 2400, 'mysite.com' ],
                        [ 'SEO automation software',    12, 22, 1800, 'mysite.com' ],
                        [ 'backlink building tool',      5,  9, 3200, 'mysite.com/tools' ],
                        [ 'rank higher on Google',      24, 18, 5400, 'mysite.com/guide' ],
                        [ 'free social bookmarking',     3,  7, 1200, 'mysite.com/list' ],
                        [ 'link building automation',   18, 31, 2100, 'mysite.com' ],
                    ];
                    foreach ( $keywords as [ $kw, $rank, $prev, $vol, $url ] ) :
                        $change = $prev - $rank;
                        $rank_color = $rank <= 10 ? '#10b981' : ( $rank <= 20 ? '#f59e0b' : '#ef4444' );
                    ?>
                    <tr>
                        <td><strong><?php echo esc_html( $kw ); ?></strong></td>
                        <td><strong style="font-size:16px;color:<?php echo esc_attr( $rank_color ); ?>">#<?php echo $rank; ?></strong></td>
                        <td style="color:#64748b;">#<?php echo $prev; ?></td>
                        <td>
                            <span style="color:<?php echo $change > 0 ? '#10b981' : '#ef4444'; ?>;font-weight:600;">
                                <?php echo $change > 0 ? '↑' : '↓'; ?> <?php echo abs( $change ); ?>
                            </span>
                        </td>
                        <td style="color:#94a3b8;"><?php echo number_format( $vol ); ?></td>
                        <td style="color:#3b82f6;font-size:12px;"><?php echo esc_html( $url ); ?></td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Backlinks Tab -->
    <div class="rfp-tab-content" id="rfp-tab-backlinks">
        <div class="rfp-grid rfp-grid-2">
            <div class="rfp-card">
                <h3 class="rfp-card-title">Backlinks Created Over Time</h3>
                <canvas id="rfp-bl-growth-chart" height="220"></canvas>
            </div>
            <div class="rfp-card">
                <h3 class="rfp-card-title">Index Rate Over Time</h3>
                <canvas id="rfp-index-rate-chart" height="220"></canvas>
            </div>
        </div>
        <div class="rfp-grid rfp-grid-4" style="margin-top:16px;">
            <?php
            $bl_types = [
                [ 'Social Bookmarks', $bl_stats['total'] > 0 ? (int)($bl_stats['total'] * 0.35) : 0, '#3b82f6' ],
                [ 'Blog Posts',       $bl_stats['total'] > 0 ? (int)($bl_stats['total'] * 0.22) : 0, '#8b5cf6' ],
                [ 'Forum Posts',      $bl_stats['total'] > 0 ? (int)($bl_stats['total'] * 0.18) : 0, '#10b981' ],
                [ 'Directories',      $bl_stats['total'] > 0 ? (int)($bl_stats['total'] * 0.10) : 0, '#f59e0b' ],
            ];
            foreach ( $bl_types as [ $label, $count, $color ] ) : ?>
            <div class="rfp-stat-card">
                <div class="rfp-stat-body">
                    <div class="rfp-stat-value" style="color:<?php echo esc_attr( $color ); ?>;"><?php echo $count; ?></div>
                    <div class="rfp-stat-label"><?php echo esc_html( $label ); ?></div>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Emails Tab -->
    <div class="rfp-tab-content" id="rfp-tab-emails">
        <div class="rfp-grid rfp-grid-2">
            <div class="rfp-card">
                <h3 class="rfp-card-title">Email Account Stats</h3>
                <?php
                $email_stats = [
                    [ 'Total Created',         $e_stats['total'],    $e_stats['total'] ?: 1,    '#3b82f6' ],
                    [ 'Successfully Verified', $e_stats['verified'], $e_stats['total'] ?: 1,    '#10b981' ],
                    [ 'Currently Active',      $e_stats['active'],   $e_stats['verified'] ?: 1, '#8b5cf6' ],
                    [ 'Banned/Suspended',      $e_stats['banned'],   $e_stats['total'] ?: 1,    '#ef4444' ],
                ];
                foreach ( $email_stats as [ $label, $value, $max, $color ] ) :
                    $pct = $max > 0 ? min( 100, round( ( $value / $max ) * 100 ) ) : 0;
                ?>
                <div style="margin-bottom:14px;">
                    <div class="rfp-progress-label-row">
                        <span><?php echo esc_html( $label ); ?></span>
                        <strong style="color:<?php echo esc_attr( $color ); ?>;"><?php echo $value; ?></strong>
                    </div>
                    <div class="rfp-progress-bar">
                        <div style="height:100%;border-radius:4px;background:<?php echo esc_attr( $color ); ?>;width:<?php echo $pct; ?>%;transition:width .5s;"></div>
                    </div>
                </div>
                <?php endforeach; ?>
            </div>
            <div class="rfp-card">
                <h3 class="rfp-card-title">Captcha Solving Stats</h3>
                <div class="rfp-stats-list">
                    <?php
                    $captcha_stats = [
                        [ 'Total Solved',              '—',    '#10b981' ],
                        [ 'Success Rate',              '—',    '#3b82f6' ],
                        [ 'Avg. Solve Time',           '—',    '#8b5cf6' ],
                        [ 'Failed Attempts',           '—',    '#ef4444' ],
                    ];
                    foreach ( $captcha_stats as [ $label, $value, $color ] ) : ?>
                    <div class="rfp-stats-row">
                        <span><?php echo esc_html( $label ); ?></span>
                        <strong style="color:<?php echo esc_attr( $color ); ?>;"><?php echo esc_html( $value ); ?></strong>
                    </div>
                    <?php endforeach; ?>
                </div>
                <p style="font-size:12px;color:#64748b;margin-top:12px;">
                    Configure captcha services in <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-settings' ) ); ?>">Settings</a> to see live stats.
                </p>
            </div>
        </div>
    </div>
</div>
