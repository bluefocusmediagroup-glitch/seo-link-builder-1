<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$search     = sanitize_text_field( $_GET['search'] ?? '' );
$filter_type   = sanitize_text_field( $_GET['type'] ?? '' );
$filter_status = sanitize_text_field( $_GET['status'] ?? '' );
$backlinks  = RFP_Backlinks::get_all( [
    'search'    => $search,
    'link_type' => $filter_type,
    'status'    => $filter_status,
] );
$stats = RFP_Backlinks::get_stats();
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">🔗 Backlinks</h1>
            <p class="rfp-subtitle">Track and monitor all your created backlinks</p>
        </div>
        <div class="rfp-header-actions">
            <button class="rfp-btn rfp-btn-secondary" id="rfp-check-index">🔄 Check Index Status</button>
            <button class="rfp-btn rfp-btn-secondary" id="rfp-export-backlinks">⬇ Export CSV</button>
        </div>
    </div>

    <!-- Stats -->
    <div class="rfp-grid rfp-grid-4" style="margin-bottom:20px;">
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo number_format( $stats['total'] ); ?></div>
                <div class="rfp-stat-label">Total Backlinks</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#10b981;"><?php echo $stats['indexed']; ?></div>
                <div class="rfp-stat-label">Indexed</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#f59e0b;"><?php echo $stats['pending']; ?></div>
                <div class="rfp-stat-label">Pending</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#ef4444;"><?php echo $stats['not_indexed']; ?></div>
                <div class="rfp-stat-label">Not Indexed</div>
            </div>
        </div>
    </div>

    <!-- Index Rate Bar -->
    <div class="rfp-card" style="margin-bottom:16px;padding:14px 20px;">
        <div class="rfp-progress-label-row">
            <span>Index Rate</span>
            <span style="color:#10b981;font-weight:700;"><?php echo $stats['index_rate']; ?>%</span>
        </div>
        <?php RFP_Admin::progress_bar( (int) $stats['index_rate'] ); ?>
        <div style="display:flex;gap:20px;margin-top:8px;">
            <span style="font-size:12px;color:#10b981;">● <?php echo $stats['indexed']; ?> indexed</span>
            <span style="font-size:12px;color:#f59e0b;">● <?php echo $stats['pending']; ?> pending</span>
            <span style="font-size:12px;color:#ef4444;">● <?php echo $stats['not_indexed']; ?> not indexed</span>
        </div>
    </div>

    <!-- Filters -->
    <form method="get" class="rfp-filters">
        <input type="hidden" name="page" value="rankflow-backlinks">
        <input type="text" name="search" class="rfp-input rfp-filter-search" placeholder="Search by URL or anchor..." value="<?php echo esc_attr( $search ); ?>">
        <select name="type" class="rfp-input rfp-filter-select">
            <option value="">All Types</option>
            <option value="social" <?php selected( $filter_type, 'social' ); ?>>Social</option>
            <option value="blog" <?php selected( $filter_type, 'blog' ); ?>>Blog</option>
            <option value="forum" <?php selected( $filter_type, 'forum' ); ?>>Forum</option>
            <option value="directory" <?php selected( $filter_type, 'directory' ); ?>>Directory</option>
            <option value="web2.0" <?php selected( $filter_type, 'web2.0' ); ?>>Web 2.0</option>
        </select>
        <select name="status" class="rfp-input rfp-filter-select">
            <option value="">All Status</option>
            <option value="indexed" <?php selected( $filter_status, 'indexed' ); ?>>Indexed</option>
            <option value="pending" <?php selected( $filter_status, 'pending' ); ?>>Pending</option>
            <option value="not-indexed" <?php selected( $filter_status, 'not-indexed' ); ?>>Not Indexed</option>
        </select>
        <button type="submit" class="rfp-btn rfp-btn-secondary">🔍 Filter</button>
    </form>

    <!-- Table -->
    <div class="rfp-table-wrap">
        <table class="rfp-table">
            <thead>
                <tr>
                    <th>#</th>
                    <th>Backlink URL</th>
                    <th>Anchor Text</th>
                    <th>Type</th>
                    <th>DA</th>
                    <th>Tier</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if ( empty( $backlinks ) ) : ?>
                <tr><td colspan="9" class="rfp-empty">No backlinks found.</td></tr>
                <?php else : ?>
                <?php foreach ( $backlinks as $i => $bl ) :
                    $da_color = $bl['da'] >= 70 ? '#10b981' : ( $bl['da'] >= 40 ? '#f59e0b' : '#ef4444' );
                    $status_map = [
                        'indexed'     => [ 'success', '✅' ],
                        'pending'     => [ 'warning', '⏳' ],
                        'not-indexed' => [ 'danger',  '❌' ],
                    ];
                    [ $badge_type, $icon ] = $status_map[ $bl['status'] ] ?? [ 'blue', '?' ];
                    $tier_colors = [ 1 => 'blue', 2 => 'purple', 3 => 'success' ];
                ?>
                <tr>
                    <td style="color:#64748b;"><?php echo $i + 1; ?></td>
                    <td>
                        <div style="display:flex;align-items:center;gap:6px;">
                            <span><?php echo $icon; ?></span>
                            <span class="rfp-url-cell"><?php echo esc_html( $bl['url'] ); ?></span>
                        </div>
                    </td>
                    <td><em style="color:#3b82f6;">"<?php echo esc_html( $bl['anchor_text'] ); ?>"</em></td>
                    <td><?php RFP_Admin::badge( $bl['link_type'], 'blue' ); ?></td>
                    <td><strong style="color:<?php echo esc_attr( $da_color ); ?>;"><?php echo (int) $bl['da']; ?></strong></td>
                    <td><?php RFP_Admin::badge( 'T' . $bl['tier'], $tier_colors[ (int) $bl['tier'] ] ?? 'blue' ); ?></td>
                    <td><?php RFP_Admin::badge( $bl['status'], $badge_type ); ?></td>
                    <td style="font-size:12px;color:#64748b;"><?php echo esc_html( date( 'M j, Y', strtotime( $bl['created_at'] ) ) ); ?></td>
                    <td>
                        <a href="<?php echo esc_url( $bl['url'] ); ?>" target="_blank" class="rfp-btn rfp-btn-secondary rfp-btn-xs">↗</a>
                        <button class="rfp-btn rfp-btn-danger rfp-btn-xs rfp-delete-backlink" data-id="<?php echo (int) $bl['id']; ?>">🗑</button>
                    </td>
                </tr>
                <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
    <div class="rfp-table-footer">
        <span>Showing <?php echo count( $backlinks ); ?> backlinks</span>
    </div>
</div>
