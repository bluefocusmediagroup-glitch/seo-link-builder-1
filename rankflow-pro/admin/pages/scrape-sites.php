<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$search = sanitize_text_field( $_GET['search'] ?? '' );
$tag    = sanitize_text_field( $_GET['tag'] ?? '' );
$sites  = RFP_Scraper::get_sites( [ 'search' => $search, 'tag' => $tag ] );
$stats  = RFP_Scraper::get_stats();
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">🌐 Scrape Sites</h1>
            <p class="rfp-subtitle">Discover and manage free social bookmarking sites</p>
        </div>
        <div class="rfp-header-actions">
            <button class="rfp-btn rfp-btn-secondary" id="rfp-add-site-btn">+ Add Manual</button>
            <button class="rfp-btn rfp-btn-primary" id="rfp-scrape-web-btn">⚡ Auto-Scrape Web</button>
        </div>
    </div>

    <!-- Scrape Progress (hidden) -->
    <div class="rfp-card rfp-scrape-progress" id="rfp-scrape-progress" style="display:none;margin-bottom:16px;border-color:rgba(59,130,246,.4);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
            <span class="rfp-spinner">🔄</span>
            <strong>Scanning the web for free social bookmarking sites...</strong>
            <span id="rfp-scrape-pct" style="margin-left:auto;color:#3b82f6;">0%</span>
        </div>
        <div class="rfp-progress-bar" style="height:8px;">
            <div class="rfp-progress-fill" id="rfp-scrape-fill" style="width:0%;"></div>
        </div>
        <div style="display:flex;gap:20px;margin-top:8px;font-size:12px;color:#64748b;">
            <span>● Crawling search results</span>
            <span>● Filtering valid sites</span>
            <span>● Checking DA/PA scores</span>
            <span>● Verifying registration forms</span>
        </div>
    </div>

    <!-- Stats -->
    <div class="rfp-grid rfp-grid-4" style="margin-bottom:20px;">
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo $stats['total']; ?></div>
                <div class="rfp-stat-label">Total Sites</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#10b981;"><?php echo $stats['active']; ?></div>
                <div class="rfp-stat-label">Active Sites</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#8b5cf6;"><?php echo $stats['dofollow']; ?></div>
                <div class="rfp-stat-label">Dofollow</div>
            </div>
        </div>
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#f59e0b;"><?php echo $stats['high_da']; ?></div>
                <div class="rfp-stat-label">High DA (60+)</div>
            </div>
        </div>
    </div>

    <!-- Add Site Form (hidden) -->
    <div class="rfp-card" id="rfp-add-site-form" style="display:none;margin-bottom:16px;border-color:rgba(59,130,246,.4);">
        <h3 class="rfp-card-title">Add Site Manually</h3>
        <div class="rfp-form-grid">
            <div class="rfp-form-group">
                <label>Website URL</label>
                <input type="text" id="rfp-site-url" class="rfp-input" placeholder="e.g. reddit.com">
            </div>
            <div class="rfp-form-group">
                <label>DA Score</label>
                <input type="number" id="rfp-site-da" class="rfp-input" placeholder="0-100" min="0" max="100">
            </div>
            <div class="rfp-form-group">
                <label>PA Score</label>
                <input type="number" id="rfp-site-pa" class="rfp-input" placeholder="0-100" min="0" max="100">
            </div>
            <div class="rfp-form-group">
                <label>Tags (comma-separated)</label>
                <input type="text" id="rfp-site-tags" class="rfp-input" placeholder="free,dofollow,high-da">
            </div>
        </div>
        <div class="rfp-form-actions">
            <button class="rfp-btn rfp-btn-primary" id="rfp-save-site">+ Add Site</button>
            <button class="rfp-btn rfp-btn-secondary" id="rfp-cancel-site">Cancel</button>
        </div>
    </div>

    <!-- Tag Filters -->
    <div class="rfp-tag-filters">
        <?php foreach ( [ '' => 'All Sites', 'high-da' => 'High DA', 'dofollow' => 'Dofollow', 'nofollow' => 'Nofollow', 'free' => 'Free' ] as $val => $label ) : ?>
        <a href="<?php echo esc_url( admin_url( 'admin.php?page=rankflow-scrape-sites&tag=' . $val ) ); ?>"
           class="rfp-tag-filter <?php echo $tag === $val ? 'rfp-tag-active' : ''; ?>">
            🏷 <?php echo esc_html( $label ); ?>
        </a>
        <?php endforeach; ?>
    </div>

    <!-- Filters -->
    <form method="get" class="rfp-filters">
        <input type="hidden" name="page" value="rankflow-scrape-sites">
        <input type="hidden" name="tag" value="<?php echo esc_attr( $tag ); ?>">
        <input type="text" name="search" class="rfp-input rfp-filter-search" placeholder="Search sites..." value="<?php echo esc_attr( $search ); ?>">
        <button type="submit" class="rfp-btn rfp-btn-secondary">🔍 Search</button>
    </form>

    <!-- Table -->
    <div class="rfp-table-wrap">
        <table class="rfp-table">
            <thead>
                <tr>
                    <th>Website</th>
                    <th>DA</th>
                    <th>PA</th>
                    <th>Type</th>
                    <th>Tags</th>
                    <th>Quality</th>
                    <th>Posts Made</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if ( empty( $sites ) ) : ?>
                <tr><td colspan="9" class="rfp-empty">No sites found. Click <strong>Auto-Scrape Web</strong> to discover sites.</td></tr>
                <?php else : ?>
                <?php foreach ( $sites as $site ) :
                    $da_color = $site['da'] >= 70 ? '#10b981' : ( $site['da'] >= 40 ? '#f59e0b' : '#ef4444' );
                    $tags     = array_filter( explode( ',', $site['tags'] ) );
                    $tag_colors = [ 'high-da' => 'success', 'free' => 'blue', 'dofollow' => 'purple', 'nofollow' => 'warning' ];
                ?>
                <tr>
                    <td>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <span>🌐</span>
                            <strong><?php echo esc_html( $site['url'] ); ?></strong>
                        </div>
                    </td>
                    <td><strong style="color:<?php echo esc_attr( $da_color ); ?>;"><?php echo (int) $site['da']; ?></strong></td>
                    <td><?php echo (int) $site['pa']; ?></td>
                    <td><?php RFP_Admin::badge( $site['site_type'], 'blue' ); ?></td>
                    <td>
                        <?php foreach ( $tags as $t ) :
                            RFP_Admin::badge( trim( $t ), $tag_colors[ trim( $t ) ] ?? 'blue' );
                        endforeach; ?>
                    </td>
                    <td>
                        <?php for ( $s = 1; $s <= 5; $s++ ) : ?>
                        <span style="color:<?php echo $s <= $site['quality'] ? '#f59e0b' : '#2a3350'; ?>;">★</span>
                        <?php endfor; ?>
                    </td>
                    <td><?php echo (int) $site['posts_made']; ?></td>
                    <td><?php RFP_Admin::badge( $site['status'], $site['status'] === 'active' ? 'success' : 'danger' ); ?></td>
                    <td>
                        <button class="rfp-btn rfp-btn-primary rfp-btn-xs">▶ Post</button>
                        <button class="rfp-btn rfp-btn-danger rfp-btn-xs rfp-delete-site" data-id="<?php echo (int) $site['id']; ?>">🗑</button>
                    </td>
                </tr>
                <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>
