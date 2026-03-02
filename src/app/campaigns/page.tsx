"use client";

import { useState } from "react";
import {
  Plus,
  Play,
  Pause,
  Trash2,
  Settings,
  Target,
  Link2,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Globe,
  FileText,
  BookOpen,
  Users,
} from "lucide-react";

const campaigns = [
  {
    id: 1,
    name: "Main Site Authority Build",
    url: "https://mysite.com",
    anchor: "best SEO tools",
    status: "active",
    tier1: 45,
    tier2: 120,
    tier3: 340,
    created: "Feb 20, 2026",
    progress: 78,
  },
  {
    id: 2,
    name: "Blog Network Expansion",
    url: "https://myblog.com/post-1",
    anchor: "SEO automation software",
    status: "active",
    tier1: 20,
    tier2: 60,
    tier3: 180,
    created: "Feb 25, 2026",
    progress: 45,
  },
  {
    id: 3,
    name: "Social Bookmarks Blast",
    url: "https://mysite.com/landing",
    anchor: "rank higher on Google",
    status: "paused",
    tier1: 80,
    tier2: 0,
    tier3: 0,
    created: "Mar 1, 2026",
    progress: 92,
  },
  {
    id: 4,
    name: "Forum Profile Links",
    url: "https://mysite.com/about",
    anchor: "click here",
    status: "queued",
    tier1: 15,
    tier2: 45,
    tier3: 0,
    created: "Mar 2, 2026",
    progress: 0,
  },
];

const tierColors = {
  tier1: { color: "var(--accent)", bg: "rgba(59,130,246,0.1)", label: "Tier 1" },
  tier2: { color: "var(--purple)", bg: "rgba(139,92,246,0.1)", label: "Tier 2" },
  tier3: { color: "var(--success)", bg: "rgba(16,185,129,0.1)", label: "Tier 3" },
};

const linkTypes = [
  { icon: BookOpen, label: "Social Bookmarks", count: 340 },
  { icon: FileText, label: "Blog Posts", count: 120 },
  { icon: Users, label: "Forum Posts", count: 85 },
  { icon: Globe, label: "Web 2.0", count: 210 },
];

export default function CampaignsPage() {
  const [showNew, setShowNew] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [newCampaign, setNewCampaign] = useState({
    name: "",
    url: "",
    anchor: "",
    tier1: true,
    tier2: true,
    tier3: false,
  });

  return (
    <div style={{ padding: "24px", maxWidth: "1200px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Campaigns
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Manage your SEO link building campaigns
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowNew(!showNew)}>
          <Plus size={14} />
          New Campaign
        </button>
      </div>

      {/* New Campaign Form */}
      {showNew && (
        <div className="card" style={{ marginBottom: "24px", borderColor: "rgba(59,130,246,0.4)" }}>
          <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
            Create New Campaign
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "14px" }}>
            <div>
              <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                Campaign Name
              </label>
              <input
                className="input"
                placeholder="e.g. Main Site Authority Build"
                value={newCampaign.name}
                onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
              />
            </div>
            <div>
              <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                Target URL
              </label>
              <input
                className="input"
                placeholder="https://yoursite.com/page"
                value={newCampaign.url}
                onChange={(e) => setNewCampaign({ ...newCampaign, url: e.target.value })}
              />
            </div>
            <div>
              <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                Primary Anchor Text
              </label>
              <input
                className="input"
                placeholder="e.g. best SEO tools 2026"
                value={newCampaign.anchor}
                onChange={(e) => setNewCampaign({ ...newCampaign, anchor: e.target.value })}
              />
            </div>
            <div>
              <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                Link Type
              </label>
              <select className="input">
                <option>Social Bookmarks + Blogs</option>
                <option>Social Bookmarks Only</option>
                <option>Blog Posts Only</option>
                <option>Full Tiered (All Types)</option>
              </select>
            </div>
          </div>

          {/* Tier Selection */}
          <div style={{ marginBottom: "16px" }}>
            <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "10px" }}>
              Link Tiers
            </label>
            <div style={{ display: "flex", gap: "12px" }}>
              {(["tier1", "tier2", "tier3"] as const).map((tier) => {
                const t = tierColors[tier];
                const checked = newCampaign[tier];
                return (
                  <div
                    key={tier}
                    onClick={() => setNewCampaign({ ...newCampaign, [tier]: !checked })}
                    style={{
                      padding: "10px 16px",
                      borderRadius: "8px",
                      border: `2px solid ${checked ? t.color : "var(--border)"}`,
                      background: checked ? t.bg : "transparent",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <div style={{
                      width: "12px",
                      height: "12px",
                      borderRadius: "50%",
                      background: checked ? t.color : "var(--border)",
                      transition: "background 0.2s",
                    }} />
                    <span style={{ fontSize: "13px", color: checked ? t.color : "var(--text-muted)", fontWeight: "500" }}>
                      {t.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button className="btn-primary">
              <Play size={13} />
              Create & Start
            </button>
            <button className="btn-secondary" onClick={() => setShowNew(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Visual Flow Diagram */}
      <div className="card" style={{ marginBottom: "24px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
          Campaign Flow Diagram
        </h3>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0", padding: "20px 0", overflowX: "auto" }}>
          {/* Target URL */}
          <div className="flow-node tier-1" style={{ minWidth: "160px" }}>
            <div style={{ fontSize: "10px", color: "var(--accent)", fontWeight: "700", marginBottom: "4px", textTransform: "uppercase" }}>
              Target URL
            </div>
            <div style={{ fontSize: "12px", color: "var(--text-primary)" }}>mysite.com</div>
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>Tier 1 Target</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0 8px" }}>
            <ArrowRight size={16} color="var(--accent)" />
          </div>

          {/* Tier 1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Social Bookmark", "Blog Post", "Web 2.0"].map((t) => (
              <div key={t} className="flow-node tier-1" style={{ minWidth: "130px" }}>
                <div style={{ fontSize: "10px", color: "var(--accent)", fontWeight: "700", marginBottom: "2px" }}>TIER 1</div>
                <div style={{ fontSize: "12px", color: "var(--text-primary)" }}>{t}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0 8px" }}>
            <ArrowRight size={16} color="var(--purple)" />
          </div>

          {/* Tier 2 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Forum Post", "Directory", "Blog Comment", "Social Share"].map((t) => (
              <div key={t} className="flow-node tier-2" style={{ minWidth: "130px" }}>
                <div style={{ fontSize: "10px", color: "var(--purple)", fontWeight: "700", marginBottom: "2px" }}>TIER 2</div>
                <div style={{ fontSize: "12px", color: "var(--text-primary)" }}>{t}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0 8px" }}>
            <ArrowRight size={16} color="var(--success)" />
          </div>

          {/* Tier 3 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Bookmark Blast", "Ping Services", "RSS Submit"].map((t) => (
              <div key={t} className="flow-node tier-3" style={{ minWidth: "130px" }}>
                <div style={{ fontSize: "10px", color: "var(--success)", fontWeight: "700", marginBottom: "2px" }}>TIER 3</div>
                <div style={{ fontSize: "12px", color: "var(--text-primary)" }}>{t}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginTop: "12px" }}>
          {Object.entries(tierColors).map(([key, val]) => (
            <div key={key} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <div style={{ width: "10px", height: "10px", borderRadius: "2px", background: val.color }} />
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{val.label} — Direct links to target</span>
            </div>
          ))}
        </div>
      </div>

      {/* Campaign List */}
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {campaigns.map((c) => (
          <div key={c.id} className="card" style={{ padding: "0" }}>
            {/* Campaign Header */}
            <div
              style={{
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                cursor: "pointer",
              }}
              onClick={() => setExpandedId(expandedId === c.id ? null : c.id)}
            >
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "8px",
                background: c.status === "active" ? "rgba(59,130,246,0.15)" : "rgba(42,51,80,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
                <Target size={16} color={c.status === "active" ? "var(--accent)" : "var(--text-muted)"} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                  <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{c.name}</span>
                  <span className={`badge ${c.status === "active" ? "badge-success" : c.status === "paused" ? "badge-warning" : "badge-blue"}`}>
                    {c.status}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "16px" }}>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    <Link2 size={10} style={{ display: "inline", marginRight: "4px" }} />
                    {c.url}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                    Anchor: &quot;{c.anchor}&quot;
                  </span>
                </div>
              </div>

              {/* Progress */}
              <div style={{ width: "120px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>Progress</span>
                  <span style={{ fontSize: "11px", color: "var(--text-secondary)" }}>{c.progress}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                </div>
              </div>

              {/* Tier counts */}
              <div style={{ display: "flex", gap: "8px" }}>
                {(["tier1", "tier2", "tier3"] as const).map((tier) => {
                  const t = tierColors[tier];
                  const count = c[tier];
                  return (
                    <div key={tier} style={{
                      padding: "4px 8px",
                      borderRadius: "6px",
                      background: count > 0 ? t.bg : "transparent",
                      border: `1px solid ${count > 0 ? t.color : "var(--border)"}`,
                      textAlign: "center",
                      minWidth: "50px",
                    }}>
                      <div style={{ fontSize: "14px", fontWeight: "700", color: count > 0 ? t.color : "var(--text-muted)" }}>{count}</div>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>{t.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "6px" }}>
                {c.status === "active" ? (
                  <button className="btn-secondary" style={{ padding: "6px 10px" }}>
                    <Pause size={13} />
                  </button>
                ) : (
                  <button className="btn-primary" style={{ padding: "6px 10px" }}>
                    <Play size={13} />
                  </button>
                )}
                <button className="btn-secondary" style={{ padding: "6px 10px" }}>
                  <Settings size={13} />
                </button>
                <button className="btn-danger" style={{ padding: "6px 10px" }}>
                  <Trash2 size={13} />
                </button>
              </div>

              {expandedId === c.id ? <ChevronUp size={16} color="var(--text-muted)" /> : <ChevronDown size={16} color="var(--text-muted)" />}
            </div>

            {/* Expanded Details */}
            {expandedId === c.id && (
              <div style={{
                borderTop: "1px solid var(--border)",
                padding: "16px 20px",
                background: "rgba(0,0,0,0.1)",
              }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                  {linkTypes.map((lt) => {
                    const Icon = lt.icon;
                    return (
                      <div key={lt.label} style={{
                        background: "var(--bg-secondary)",
                        borderRadius: "8px",
                        padding: "12px",
                        border: "1px solid var(--border)",
                      }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                          <Icon size={14} color="var(--accent)" />
                          <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{lt.label}</span>
                        </div>
                        <div style={{ fontSize: "20px", fontWeight: "700", color: "var(--text-primary)" }}>{lt.count}</div>
                        <div style={{ fontSize: "11px", color: "var(--success)", marginTop: "2px" }}>+12 today</div>
                      </div>
                    );
                  })}
                </div>
                <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Created: {c.created}</span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>•</span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Total links: {c.tier1 + c.tier2 + c.tier3}</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
