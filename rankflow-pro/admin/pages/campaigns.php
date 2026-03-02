<?php if ( ! defined( 'ABSPATH' ) ) exit; ?>
<?php
$campaigns = RFP_Campaigns::get_all();
$stats     = RFP_Campaigns::get_stats();
?>
<div class="rfp-wrap">
    <div class="rfp-header">
        <div>
            <h1 class="rfp-title">🎯 Campaigns</h1>
            <p class="rfp-subtitle">Manage your SEO link building campaigns</p>
        </div>
        <button class="rfp-btn rfp-btn-primary" id="rfp-new-campaign-btn">+ New Campaign</button>
    </div>

    <!-- Stats -->
    <div class="rfp-grid rfp-grid-3" style="margin-bottom:20px;">
        <div class="rfp-stat-card">
            <div class="rfp-stat-body">
                <div class="rfp-stat-value" style="color:#3b82f6;"><?php echo $stats['total']; ?></div>
                <div class="rfp-stat-label">Total Campaigns</div>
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
                <div class="rfp-stat-value" style="color:#f59e0b;"><?php echo $stats['paused']; ?></div>
                <div class="rfp-stat-label">Paused</div>
            </div>
        </div>
    </div>

    <!-- New Campaign Form (hidden by default) -->
    <div class="rfp-card rfp-new-form" id="rfp-new-campaign-form" style="display:none;margin-bottom:20px;border-color:rgba(59,130,246,.4);">
        <h3 class="rfp-card-title">Create New Campaign</h3>
        <div class="rfp-form-grid">
            <div class="rfp-form-group">
                <label>Campaign Name</label>
                <input type="text" id="rfp-c-name" class="rfp-input" placeholder="e.g. Main Site Authority Build">
            </div>
            <div class="rfp-form-group">
                <label>Target URL</label>
                <input type="url" id="rfp-c-url" class="rfp-input" placeholder="https://yoursite.com/page">
            </div>
            <div class="rfp-form-group">
                <label>Primary Anchor Text</label>
                <input type="text" id="rfp-c-anchor" class="rfp-input" placeholder="e.g. best SEO tools 2026">
            </div>
            <div class="rfp-form-group">
                <label>Link Type</label>
                <select id="rfp-c-type" class="rfp-input">
                    <option value="all">Social Bookmarks + Blogs</option>
                    <option value="social">Social Bookmarks Only</option>
                    <option value="blog">Blog Posts Only</option>
                    <option value="full">Full Tiered (All Types)</option>
                </select>
            </div>
        </div>
        <div class="rfp-tier-selector">
            <label>Link Tiers</label>
            <div class="rfp-tier-options">
                <label class="rfp-tier-option rfp-tier-1 rfp-tier-active" data-tier="tier1">
                    <input type="checkbox" name="tier1" checked> Tier 1
                </label>
                <label class="rfp-tier-option rfp-tier-2 rfp-tier-active" data-tier="tier2">
                    <input type="checkbox" name="tier2" checked> Tier 2
                </label>
                <label class="rfp-tier-option rfp-tier-3" data-tier="tier3">
                    <input type="checkbox" name="tier3"> Tier 3
                </label>
            </div>
        </div>
        <div class="rfp-form-actions">
            <button class="rfp-btn rfp-btn-primary" id="rfp-create-campaign">▶ Create &amp; Start</button>
            <button class="rfp-btn rfp-btn-secondary" id="rfp-cancel-campaign">Cancel</button>
        </div>
    </div>

    <!-- Visual Flow Diagram -->
    <div class="rfp-card" style="margin-bottom:20px;">
        <h3 class="rfp-card-title">Campaign Tier Flow Diagram</h3>
        <div class="rfp-flow-diagram">
            <div class="rfp-flow-node rfp-flow-target">
                <div class="rfp-flow-node-label">TARGET URL</div>
                <div class="rfp-flow-node-name">Your Site</div>
            </div>
            <div class="rfp-flow-arrow">→</div>
            <div class="rfp-flow-column">
                <div class="rfp-flow-node rfp-flow-tier1">
                    <div class="rfp-flow-node-label">TIER 1</div>
                    <div class="rfp-flow-node-name">Social Bookmark</div>
                </div>
                <div class="rfp-flow-node rfp-flow-tier1">
                    <div class="rfp-flow-node-label">TIER 1</div>
                    <div class="rfp-flow-node-name">Blog Post</div>
                </div>
                <div class="rfp-flow-node rfp-flow-tier1">
                    <div class="rfp-flow-node-label">TIER 1</div>
                    <div class="rfp-flow-node-name">Web 2.0</div>
                </div>
            </div>
            <div class="rfp-flow-arrow">→</div>
            <div class="rfp-flow-column">
                <div class="rfp-flow-node rfp-flow-tier2">
                    <div class="rfp-flow-node-label">TIER 2</div>
                    <div class="rfp-flow-node-name">Forum Post</div>
                </div>
                <div class="rfp-flow-node rfp-flow-tier2">
                    <div class="rfp-flow-node-label">TIER 2</div>
                    <div class="rfp-flow-node-name">Directory</div>
                </div>
                <div class="rfp-flow-node rfp-flow-tier2">
                    <div class="rfp-flow-node-label">TIER 2</div>
                    <div class="rfp-flow-node-name">Blog Comment</div>
                </div>
            </div>
            <div class="rfp-flow-arrow">→</div>
            <div class="rfp-flow-column">
                <div class="rfp-flow-node rfp-flow-tier3">
                    <div class="rfp-flow-node-label">TIER 3</div>
                    <div class="rfp-flow-node-name">Bookmark Blast</div>
                </div>
                <div class="rfp-flow-node rfp-flow-tier3">
                    <div class="rfp-flow-node-label">TIER 3</div>
                    <div class="rfp-flow-node-name">Ping Services</div>
                </div>
            </div>
        </div>
    </div>

    <!-- Campaign List -->
    <div id="rfp-campaigns-list">
        <?php if ( empty( $campaigns ) ) : ?>
        <div class="rfp-card rfp-empty-state">
            <p>No campaigns yet. Click <strong>+ New Campaign</strong> to get started.</p>
        </div>
        <?php else : ?>
        <?php foreach ( $campaigns as $c ) :
            $tier1 = (int) $c['tier1'];
            $tier2 = (int) $c['tier2'];
            $tier3 = (int) $c['tier3'];
        ?>
        <div class="rfp-card rfp-campaign-card" data-id="<?php echo (int) $c['id']; ?>">
            <div class="rfp-campaign-header">
                <div class="rfp-campaign-icon" style="background:<?php echo $c['status'] === 'active' ? 'rgba(59,130,246,.15)' : 'rgba(42,51,80,.5)'; ?>">
                    🎯
                </div>
                <div class="rfp-campaign-details">
                    <div class="rfp-campaign-title-row">
                        <strong><?php echo esc_html( $c['name'] ); ?></strong>
                        <?php RFP_Admin::badge( $c['status'], $c['status'] === 'active' ? 'success' : ( $c['status'] === 'paused' ? 'warning' : 'blue' ) ); ?>
                    </div>
                    <div class="rfp-campaign-meta">
                        <span>🔗 <?php echo esc_html( $c['target_url'] ); ?></span>
                        <span>Anchor: "<?php echo esc_html( $c['anchor_text'] ); ?>"</span>
                        <span>Created: <?php echo esc_html( date( 'M j, Y', strtotime( $c['created_at'] ) ) ); ?></span>
                    </div>
                </div>
                <div class="rfp-campaign-progress-wrap">
                    <div class="rfp-progress-label-row">
                        <span>Progress</span><span><?php echo (int) $c['progress']; ?>%</span>
                    </div>
                    <?php RFP_Admin::progress_bar( (int) $c['progress'] ); ?>
                </div>
                <div class="rfp-tier-badges">
                    <div class="rfp-tier-badge rfp-tier-badge-1 <?php echo $tier1 ? '' : 'rfp-tier-inactive'; ?>">
                        <span><?php echo $tier1; ?></span><small>T1</small>
                    </div>
                    <div class="rfp-tier-badge rfp-tier-badge-2 <?php echo $tier2 ? '' : 'rfp-tier-inactive'; ?>">
                        <span><?php echo $tier2; ?></span><small>T2</small>
                    </div>
                    <div class="rfp-tier-badge rfp-tier-badge-3 <?php echo $tier3 ? '' : 'rfp-tier-inactive'; ?>">
                        <span><?php echo $tier3; ?></span><small>T3</small>
                    </div>
                </div>
                <div class="rfp-campaign-actions">
                    <?php if ( $c['status'] === 'active' ) : ?>
                    <button class="rfp-btn rfp-btn-secondary rfp-btn-sm rfp-pause-campaign" data-id="<?php echo (int) $c['id']; ?>">⏸</button>
                    <?php else : ?>
                    <button class="rfp-btn rfp-btn-primary rfp-btn-sm rfp-start-campaign" data-id="<?php echo (int) $c['id']; ?>">▶</button>
                    <?php endif; ?>
                    <button class="rfp-btn rfp-btn-danger rfp-btn-sm rfp-delete-campaign" data-id="<?php echo (int) $c['id']; ?>">🗑</button>
                </div>
            </div>
        </div>
        <?php endforeach; ?>
        <?php endif; ?>
    </div>
</div>
