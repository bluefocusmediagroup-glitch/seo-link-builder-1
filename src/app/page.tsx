"use client";

import {
  Link2,
  TrendingUp,
  Target,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Globe,
  Mail,
  FileText,
  CheckCircle,
  Clock,
  AlertTriangle,
  Zap,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts";

const rankingData = [
  { day: "Mon", rank: 45, backlinks: 12 },
  { day: "Tue", rank: 42, backlinks: 18 },
  { day: "Wed", rank: 38, backlinks: 25 },
  { day: "Thu", rank: 35, backlinks: 31 },
  { day: "Fri", rank: 30, backlinks: 42 },
  { day: "Sat", rank: 28, backlinks: 38 },
  { day: "Sun", rank: 24, backlinks: 55 },
];

const backlinkData = [
  { name: "Social", value: 340 },
  { name: "Blogs", value: 210 },
  { name: "Forums", value: 180 },
  { name: "Dirs", value: 95 },
  { name: "Web2.0", value: 145 },
];

const recentActivity = [
  { type: "backlink", msg: "Posted to Reddit.com/r/SEO", time: "2m ago", status: "success" },
  { type: "blog", msg: "Blog post created on Blogger.com", time: "8m ago", status: "success" },
  { type: "email", msg: "Email account created: user4821@gmail.com", time: "15m ago", status: "success" },
  { type: "captcha", msg: "Captcha solved for Digg.com", time: "22m ago", status: "success" },
  { type: "warning", msg: "Rate limit reached for StumbleUpon", time: "35m ago", status: "warning" },
  { type: "backlink", msg: "Submitted to Delicious.com", time: "41m ago", status: "success" },
  { type: "blog", msg: "Blog post created on WordPress.com", time: "1h ago", status: "success" },
  { type: "error", msg: "Failed to post to Diigo.com (timeout)", time: "1h ago", status: "error" },
];

const campaigns = [
  { name: "Main Site - Tier 1", progress: 78, links: 234, status: "active" },
  { name: "Blog Network Build", progress: 45, links: 89, status: "active" },
  { name: "Social Bookmarks", progress: 92, links: 412, status: "active" },
  { name: "Forum Profiles", progress: 20, links: 31, status: "paused" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "10px 14px",
        fontSize: "13px",
      }}>
        <p style={{ color: "var(--text-muted)", marginBottom: "4px" }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, margin: "2px 0" }}>
            {p.name}: <strong>{p.value}</strong>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div style={{ padding: "24px", maxWidth: "1400px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ marginBottom: "24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Dashboard
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Monday, March 2, 2026 — All systems operational
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-secondary">
            <Clock size={14} />
            Pause All
          </button>
          <button className="btn-primary">
            <Zap size={14} />
            Run All Campaigns
          </button>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {[
          {
            label: "Total Backlinks",
            value: "12,847",
            change: "+342 today",
            up: true,
            icon: Link2,
            color: "var(--accent)",
            bg: "rgba(59,130,246,0.1)",
          },
          {
            label: "Active Campaigns",
            value: "7",
            change: "3 running now",
            up: true,
            icon: Target,
            color: "var(--purple)",
            bg: "rgba(139,92,246,0.1)",
          },
          {
            label: "Index Rate",
            value: "68.4%",
            change: "+2.1% this week",
            up: true,
            icon: TrendingUp,
            color: "var(--success)",
            bg: "rgba(16,185,129,0.1)",
          },
          {
            label: "Avg. Keyword Rank",
            value: "#24",
            change: "↑ 8 positions",
            up: true,
            icon: Activity,
            color: "var(--warning)",
            bg: "rgba(245,158,11,0.1)",
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="stat-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    {stat.label}
                  </p>
                  <p style={{ fontSize: "28px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
                    {stat.value}
                  </p>
                  <p style={{ fontSize: "12px", color: stat.up ? "var(--success)" : "var(--danger)", margin: "6px 0 0", display: "flex", alignItems: "center", gap: "4px" }}>
                    {stat.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {stat.change}
                  </p>
                </div>
                <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: stat.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={20} color={stat.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", marginBottom: "24px" }}>
        {/* Ranking Chart */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <div>
              <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                Ranking Movement
              </h3>
              <p style={{ margin: "2px 0 0", fontSize: "12px", color: "var(--text-muted)" }}>
                Keyword position over time (lower = better)
              </p>
            </div>
            <select className="input" style={{ width: "auto", fontSize: "12px", padding: "4px 28px 4px 8px" }}>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={rankingData}>
              <defs>
                <linearGradient id="rankGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="linkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,51,80,0.5)" />
              <XAxis dataKey="day" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="rank" name="Rank" stroke="#3b82f6" fill="url(#rankGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="backlinks" name="Backlinks" stroke="#8b5cf6" fill="url(#linkGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Backlink Sources */}
        <div className="card">
          <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
            Backlink Sources
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={backlinkData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,51,80,0.5)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} width={45} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Links" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Campaigns + Activity */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        {/* Active Campaigns */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
              Active Campaigns
            </h3>
            <a href="/campaigns" style={{ fontSize: "12px", color: "var(--accent)", textDecoration: "none" }}>
              View all →
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {campaigns.map((c) => (
              <div key={c.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: "500" }}>{c.name}</span>
                    <span className={`badge ${c.status === "active" ? "badge-success" : "badge-warning"}`}>
                      {c.status}
                    </span>
                  </div>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{c.links} links</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${c.progress}%` }} />
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                  {c.progress}% complete
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
              Recent Activity
            </h3>
            <span className="badge badge-blue">Live</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "280px", overflowY: "auto" }}>
            {recentActivity.map((item, i) => {
              const icons: Record<string, React.ReactNode> = {
                backlink: <Link2 size={13} color="var(--accent)" />,
                blog: <FileText size={13} color="var(--purple)" />,
                email: <Mail size={13} color="var(--success)" />,
                captcha: <CheckCircle size={13} color="var(--success)" />,
                warning: <AlertTriangle size={13} color="var(--warning)" />,
                error: <AlertTriangle size={13} color="var(--danger)" />,
              };
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    background: item.status === "error" ? "rgba(239,68,68,0.05)" : item.status === "warning" ? "rgba(245,158,11,0.05)" : "transparent",
                  }}
                >
                  <div style={{ marginTop: "2px", flexShrink: 0 }}>{icons[item.type]}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>{item.msg}</p>
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--text-muted)", flexShrink: 0 }}>{item.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginTop: "16px" }}>
        {[
          { label: "Emails Created", value: "284", icon: Mail, color: "var(--success)" },
          { label: "Captchas Solved", value: "1,923", icon: CheckCircle, color: "var(--accent)" },
          { label: "Sites Scraped", value: "847", icon: Globe, color: "var(--purple)" },
          { label: "Blog Posts", value: "156", icon: FileText, color: "var(--warning)" },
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
                <p style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: "var(--text-primary)" }}>{s.value}</p>
                <p style={{ margin: 0, fontSize: "12px", color: "var(--text-muted)" }}>{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
