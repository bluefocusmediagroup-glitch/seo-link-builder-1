"use client";

import { useState } from "react";
import {
  Link2,
  Search,
  Filter,
  Download,
  RefreshCw,
  CheckCircle,
  XCircle,
  Clock,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";

const backlinks = [
  { id: 1, url: "reddit.com/r/seo/comments/abc123", target: "mysite.com", anchor: "best SEO tools", type: "Social", da: 91, status: "indexed", tier: 1, date: "Mar 2, 2026" },
  { id: 2, url: "myblog.wordpress.com/post-seo-tips", target: "mysite.com", anchor: "SEO automation", type: "Blog", da: 34, status: "indexed", tier: 1, date: "Mar 2, 2026" },
  { id: 3, url: "digg.com/story/seo-tools-2026", target: "mysite.com", anchor: "rank higher", type: "Social", da: 72, status: "pending", tier: 1, date: "Mar 1, 2026" },
  { id: 4, url: "stumbleupon.com/su/abc", target: "mysite.com", anchor: "click here", type: "Social", da: 68, status: "indexed", tier: 2, date: "Mar 1, 2026" },
  { id: 5, url: "delicious.com/tag/seo", target: "mysite.com", anchor: "SEO tools", type: "Social", da: 65, status: "not-indexed", tier: 2, date: "Feb 28, 2026" },
  { id: 6, url: "forum.blackhatworld.com/thread/123", target: "mysite.com", anchor: "best tools", type: "Forum", da: 55, status: "indexed", tier: 2, date: "Feb 28, 2026" },
  { id: 7, url: "blogger.com/blog/post-123", target: "mysite.com", anchor: "SEO automation software", type: "Blog", da: 42, status: "indexed", tier: 1, date: "Feb 27, 2026" },
  { id: 8, url: "web20site.com/user/myprofile", target: "mysite.com", anchor: "mysite.com", type: "Web 2.0", da: 28, status: "pending", tier: 3, date: "Feb 27, 2026" },
  { id: 9, url: "directory.com/listing/seo", target: "mysite.com", anchor: "SEO services", type: "Directory", da: 31, status: "indexed", tier: 2, date: "Feb 26, 2026" },
  { id: 10, url: "tumblr.com/post/seo-tips", target: "mysite.com", anchor: "learn SEO", type: "Blog", da: 78, status: "indexed", tier: 1, date: "Feb 26, 2026" },
  { id: 11, url: "pinterest.com/pin/seo-tools", target: "mysite.com", anchor: "SEO tools", type: "Social", da: 94, status: "not-indexed", tier: 1, date: "Feb 25, 2026" },
  { id: 12, url: "medium.com/@user/seo-guide", target: "mysite.com", anchor: "complete SEO guide", type: "Blog", da: 95, status: "indexed", tier: 1, date: "Feb 25, 2026" },
];

const statusIcon = (status: string) => {
  if (status === "indexed") return <CheckCircle size={13} color="var(--success)" />;
  if (status === "not-indexed") return <XCircle size={13} color="var(--danger)" />;
  return <Clock size={13} color="var(--warning)" />;
};

const statusBadge = (status: string) => {
  if (status === "indexed") return <span className="badge badge-success">Indexed</span>;
  if (status === "not-indexed") return <span className="badge badge-danger">Not Indexed</span>;
  return <span className="badge badge-warning">Pending</span>;
};

const tierBadge = (tier: number) => {
  const colors = ["", "badge-blue", "badge-purple", "badge-success"];
  return <span className={`badge ${colors[tier]}`}>T{tier}</span>;
};

const daColor = (da: number) => {
  if (da >= 70) return "var(--success)";
  if (da >= 40) return "var(--warning)";
  return "var(--danger)";
};

export default function BacklinksPage() {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const filtered = backlinks.filter((b) => {
    const matchSearch = b.url.includes(search) || b.anchor.includes(search);
    const matchType = filterType === "all" || b.type.toLowerCase() === filterType;
    const matchStatus = filterStatus === "all" || b.status === filterStatus;
    return matchSearch && matchType && matchStatus;
  });

  const indexed = backlinks.filter((b) => b.status === "indexed").length;
  const pending = backlinks.filter((b) => b.status === "pending").length;
  const notIndexed = backlinks.filter((b) => b.status === "not-indexed").length;

  return (
    <div style={{ padding: "24px", maxWidth: "1400px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Backlinks
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Track and monitor all your created backlinks
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-secondary">
            <RefreshCw size={14} />
            Check Index Status
          </button>
          <button className="btn-secondary">
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "20px" }}>
        {[
          { label: "Total Backlinks", value: backlinks.length, color: "var(--accent)", icon: Link2 },
          { label: "Indexed", value: indexed, color: "var(--success)", icon: CheckCircle },
          { label: "Pending", value: pending, color: "var(--warning)", icon: Clock },
          { label: "Not Indexed", value: notIndexed, color: "var(--danger)", icon: XCircle },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
              <Icon size={20} color={s.color} />
              <div>
                <p style={{ margin: 0, fontSize: "22px", fontWeight: "700", color: "var(--text-primary)" }}>{s.value}</p>
                <p style={{ margin: 0, fontSize: "12px", color: "var(--text-muted)" }}>{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Index Rate Bar */}
      <div className="card" style={{ marginBottom: "20px", padding: "14px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Index Rate</span>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--success)" }}>
            {Math.round((indexed / backlinks.length) * 100)}%
          </span>
        </div>
        <div className="progress-bar" style={{ height: "8px" }}>
          <div className="progress-fill" style={{ width: `${Math.round((indexed / backlinks.length) * 100)}%` }} />
        </div>
        <div style={{ display: "flex", gap: "20px", marginTop: "8px" }}>
          <span style={{ fontSize: "11px", color: "var(--success)" }}>● {indexed} indexed</span>
          <span style={{ fontSize: "11px", color: "var(--warning)" }}>● {pending} pending</span>
          <span style={{ fontSize: "11px", color: "var(--danger)" }}>● {notIndexed} not indexed</span>
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "16px", flexWrap: "wrap" }}>
        <div style={{ position: "relative", flex: 1, minWidth: "200px" }}>
          <Search size={14} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            className="input"
            style={{ paddingLeft: "32px" }}
            placeholder="Search by URL or anchor text..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="input" style={{ width: "140px" }} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
          <option value="all">All Types</option>
          <option value="social">Social</option>
          <option value="blog">Blog</option>
          <option value="forum">Forum</option>
          <option value="directory">Directory</option>
          <option value="web 2.0">Web 2.0</option>
        </select>
        <select className="input" style={{ width: "140px" }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="indexed">Indexed</option>
          <option value="pending">Pending</option>
          <option value="not-indexed">Not Indexed</option>
        </select>
        <select className="input" style={{ width: "140px" }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort: Date</option>
          <option value="da">Sort: DA</option>
          <option value="tier">Sort: Tier</option>
        </select>
        <button className="btn-secondary">
          <Filter size={14} />
          More Filters
        </button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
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
            {filtered.map((b, i) => (
              <tr key={b.id}>
                <td style={{ color: "var(--text-muted)", fontSize: "12px" }}>{i + 1}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    {statusIcon(b.status)}
                    <span style={{ fontSize: "13px", color: "var(--text-primary)", maxWidth: "280px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", display: "block" }}>
                      {b.url}
                    </span>
                  </div>
                </td>
                <td>
                  <span style={{ fontSize: "13px", color: "var(--accent)", fontStyle: "italic" }}>&quot;{b.anchor}&quot;</span>
                </td>
                <td>
                  <span className="badge badge-blue">{b.type}</span>
                </td>
                <td>
                  <span style={{ fontSize: "13px", fontWeight: "600", color: daColor(b.da) }}>{b.da}</span>
                </td>
                <td>{tierBadge(b.tier)}</td>
                <td>{statusBadge(b.status)}</td>
                <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>{b.date}</td>
                <td>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--text-muted)",
                      padding: "4px",
                      borderRadius: "4px",
                      transition: "color 0.2s",
                    }}>
                      <ExternalLink size={13} />
                    </button>
                    <button style={{
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--text-muted)",
                      padding: "4px",
                      borderRadius: "4px",
                      transition: "color 0.2s",
                    }}>
                      <RefreshCw size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
        <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
          Showing {filtered.length} of {backlinks.length} backlinks
        </span>
        <div style={{ display: "flex", gap: "6px" }}>
          {[1, 2, 3, "...", 12].map((p, i) => (
            <button
              key={i}
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "6px",
                border: `1px solid ${p === 1 ? "var(--accent)" : "var(--border)"}`,
                background: p === 1 ? "rgba(59,130,246,0.15)" : "transparent",
                color: p === 1 ? "var(--accent)" : "var(--text-muted)",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
