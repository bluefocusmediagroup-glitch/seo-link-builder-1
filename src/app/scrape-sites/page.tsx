"use client";

import { useState } from "react";
import {
  Globe,
  Search,
  Play,
  RefreshCw,
  Download,
  Tag,
  Star,
  CheckCircle,
  XCircle,
  Plus,
  Filter,
  Zap,
  Database,
} from "lucide-react";

const sites = [
  { id: 1, url: "reddit.com", da: 91, pa: 88, type: "Social", tags: ["high-da", "free", "dofollow"], status: "active", lastChecked: "2h ago", posts: 234, quality: 5 },
  { id: 2, url: "digg.com", da: 72, pa: 70, type: "Social", tags: ["free", "dofollow"], status: "active", lastChecked: "3h ago", posts: 89, quality: 4 },
  { id: 3, url: "stumbleupon.com", da: 68, pa: 65, type: "Social", tags: ["free"], status: "active", lastChecked: "5h ago", posts: 156, quality: 4 },
  { id: 4, url: "delicious.com", da: 65, pa: 62, type: "Social", tags: ["free", "dofollow"], status: "active", lastChecked: "1d ago", posts: 312, quality: 3 },
  { id: 5, url: "diigo.com", da: 60, pa: 58, type: "Social", tags: ["free"], status: "active", lastChecked: "2d ago", posts: 78, quality: 3 },
  { id: 6, url: "scoop.it", da: 55, pa: 52, type: "Social", tags: ["free", "nofollow"], status: "active", lastChecked: "1d ago", posts: 45, quality: 3 },
  { id: 7, url: "folkd.com", da: 48, pa: 45, type: "Social", tags: ["free", "dofollow"], status: "active", lastChecked: "3d ago", posts: 123, quality: 4 },
  { id: 8, url: "bibsonomy.org", da: 42, pa: 40, type: "Social", tags: ["free"], status: "active", lastChecked: "4d ago", posts: 67, quality: 2 },
  { id: 9, url: "pearltrees.com", da: 38, pa: 36, type: "Social", tags: ["free", "nofollow"], status: "inactive", lastChecked: "1w ago", posts: 34, quality: 2 },
  { id: 10, url: "slashdot.org", da: 85, pa: 82, type: "Social", tags: ["high-da", "free"], status: "active", lastChecked: "6h ago", posts: 189, quality: 5 },
  { id: 11, url: "mix.com", da: 52, pa: 50, type: "Social", tags: ["free"], status: "active", lastChecked: "2d ago", posts: 56, quality: 3 },
  { id: 12, url: "instapaper.com", da: 70, pa: 68, type: "Social", tags: ["free", "dofollow"], status: "active", lastChecked: "1d ago", posts: 98, quality: 4 },
];

const tagColors: Record<string, string> = {
  "high-da": "badge-success",
  "free": "badge-blue",
  "dofollow": "badge-purple",
  "nofollow": "badge-warning",
};

const QualityStars = ({ count }: { count: number }) => (
  <div style={{ display: "flex", gap: "2px" }}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Star
        key={i}
        size={11}
        fill={i <= count ? "var(--warning)" : "transparent"}
        color={i <= count ? "var(--warning)" : "var(--border)"}
      />
    ))}
  </div>
);

export default function ScrapeSitesPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("all");

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return p + 2;
      });
    }, 80);
  };

  const filtered = sites.filter((s) => {
    const matchSearch = s.url.includes(search);
    const matchTag = filterTag === "all" || s.tags.includes(filterTag);
    return matchSearch && matchTag;
  });

  const active = sites.filter((s) => s.status === "active").length;
  const dofollow = sites.filter((s) => s.tags.includes("dofollow")).length;
  const highDA = sites.filter((s) => s.da >= 60).length;

  return (
    <div style={{ padding: "24px", maxWidth: "1400px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Scrape Sites
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Discover and manage free social bookmarking sites
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-secondary">
            <Download size={14} />
            Export List
          </button>
          <button className="btn-secondary">
            <Plus size={14} />
            Add Manual
          </button>
          <button
            className="btn-primary"
            onClick={startScan}
            disabled={isScanning}
            style={{ opacity: isScanning ? 0.7 : 1 }}
          >
            {isScanning ? (
              <>
                <RefreshCw size={14} className="spinner" />
                Scanning...
              </>
            ) : (
              <>
                <Zap size={14} />
                Auto-Scrape Web
              </>
            )}
          </button>
        </div>
      </div>

      {/* Scan Progress */}
      {isScanning && (
        <div className="card" style={{ marginBottom: "20px", borderColor: "rgba(59,130,246,0.4)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
            <RefreshCw size={16} color="var(--accent)" className="spinner" />
            <span style={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: "500" }}>
              Scanning the web for free social bookmarking sites...
            </span>
            <span style={{ fontSize: "13px", color: "var(--accent)", marginLeft: "auto" }}>{scanProgress}%</span>
          </div>
          <div className="progress-bar" style={{ height: "8px" }}>
            <div className="progress-fill" style={{ width: `${scanProgress}%` }} />
          </div>
          <div style={{ display: "flex", gap: "20px", marginTop: "8px" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>● Crawling Google search results</span>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>● Filtering valid posting sites</span>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>● Checking DA/PA scores</span>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>● Verifying registration forms</span>
          </div>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "20px" }}>
        {[
          { label: "Total Sites", value: sites.length, icon: Database, color: "var(--accent)" },
          { label: "Active Sites", value: active, icon: CheckCircle, color: "var(--success)" },
          { label: "Dofollow", value: dofollow, icon: Globe, color: "var(--purple)" },
          { label: "High DA (60+)", value: highDA, icon: Star, color: "var(--warning)" },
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

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={14} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            className="input"
            style={{ paddingLeft: "32px" }}
            placeholder="Search sites..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="input" style={{ width: "150px" }} value={filterTag} onChange={(e) => setFilterTag(e.target.value)}>
          <option value="all">All Tags</option>
          <option value="high-da">High DA</option>
          <option value="dofollow">Dofollow</option>
          <option value="nofollow">Nofollow</option>
          <option value="free">Free</option>
        </select>
        <select className="input" style={{ width: "150px" }}>
          <option>Sort: DA (High)</option>
          <option>Sort: DA (Low)</option>
          <option>Sort: Posts</option>
          <option>Sort: Quality</option>
        </select>
        <button className="btn-secondary">
          <Filter size={14} />
          Filters
        </button>
      </div>

      {/* Tag Quick Filters */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
        {["all", "high-da", "dofollow", "nofollow", "free"].map((tag) => (
          <button
            key={tag}
            onClick={() => setFilterTag(tag)}
            style={{
              padding: "4px 12px",
              borderRadius: "20px",
              border: `1px solid ${filterTag === tag ? "var(--accent)" : "var(--border)"}`,
              background: filterTag === tag ? "rgba(59,130,246,0.15)" : "transparent",
              color: filterTag === tag ? "var(--accent)" : "var(--text-muted)",
              fontSize: "12px",
              cursor: "pointer",
              transition: "all 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <Tag size={10} />
            {tag === "all" ? "All Sites" : tag}
          </button>
        ))}
      </div>

      {/* Sites Table */}
      <div className="table-container">
        <table>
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
              <th>Last Checked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((site) => (
              <tr key={site.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "6px",
                      background: "var(--bg-secondary)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}>
                      <Globe size={13} color="var(--accent)" />
                    </div>
                    <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: "500" }}>{site.url}</span>
                  </div>
                </td>
                <td>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: site.da >= 70 ? "var(--success)" : site.da >= 40 ? "var(--warning)" : "var(--danger)" }}>
                    {site.da}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{site.pa}</span>
                </td>
                <td>
                  <span className="badge badge-blue">{site.type}</span>
                </td>
                <td>
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                    {site.tags.map((tag) => (
                      <span key={tag} className={`badge ${tagColors[tag] || "badge-blue"}`}>{tag}</span>
                    ))}
                  </div>
                </td>
                <td>
                  <QualityStars count={site.quality} />
                </td>
                <td style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{site.posts}</td>
                <td>
                  {site.status === "active" ? (
                    <span className="badge badge-success">Active</span>
                  ) : (
                    <span className="badge badge-danger">Inactive</span>
                  )}
                </td>
                <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>{site.lastChecked}</td>
                <td>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button className="btn-primary" style={{ padding: "4px 10px", fontSize: "12px" }}>
                      <Play size={11} />
                      Post
                    </button>
                    <button className="btn-secondary" style={{ padding: "4px 8px" }}>
                      <RefreshCw size={11} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
