"use client";

import { useState } from "react";
import {
  BarChart3,
  Download,
  TrendingUp,
  TrendingDown,
  Link2,
  Globe,
  Mail,
  CheckCircle,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const rankingHistory = [
  { date: "Feb 1", pos: 52 },
  { date: "Feb 5", pos: 48 },
  { date: "Feb 10", pos: 44 },
  { date: "Feb 15", pos: 40 },
  { date: "Feb 20", pos: 35 },
  { date: "Feb 25", pos: 30 },
  { date: "Mar 1", pos: 24 },
];

const backlinkGrowth = [
  { week: "W1", created: 120, indexed: 80 },
  { week: "W2", created: 180, indexed: 130 },
  { week: "W3", created: 240, indexed: 190 },
  { week: "W4", created: 310, indexed: 260 },
  { week: "W5", created: 280, indexed: 240 },
  { week: "W6", created: 350, indexed: 300 },
  { week: "W7", created: 420, indexed: 370 },
  { week: "W8", created: 390, indexed: 340 },
];

const linkTypeData = [
  { name: "Social Bookmarks", value: 340, color: "#3b82f6" },
  { name: "Blog Posts", value: 210, color: "#8b5cf6" },
  { name: "Forum Posts", value: 180, color: "#10b981" },
  { name: "Directories", value: 95, color: "#f59e0b" },
  { name: "Web 2.0", value: 145, color: "#ef4444" },
];

const keywords = [
  { keyword: "best SEO tools 2026", rank: 8, prev: 15, volume: 2400, url: "mysite.com" },
  { keyword: "SEO automation software", rank: 12, prev: 22, volume: 1800, url: "mysite.com" },
  { keyword: "backlink building tool", rank: 5, prev: 9, volume: 3200, url: "mysite.com/tools" },
  { keyword: "rank higher on Google", rank: 24, prev: 18, volume: 5400, url: "mysite.com/guide" },
  { keyword: "free social bookmarking sites", rank: 3, prev: 7, volume: 1200, url: "mysite.com/list" },
  { keyword: "link building automation", rank: 18, prev: 31, volume: 2100, url: "mysite.com" },
];

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "8px", padding: "10px 14px", fontSize: "13px" }}>
        <p style={{ color: "var(--text-muted)", marginBottom: "4px" }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color, margin: "2px 0" }}>{p.name}: <strong>{p.value}</strong></p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "rankings" | "backlinks" | "emails">("overview");
  const [dateRange, setDateRange] = useState("30d");

  return (
    <div style={{ padding: "24px", maxWidth: "1400px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Reports & Analytics
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Track your SEO performance and campaign results
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <select className="input" style={{ width: "130px" }} value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <button className="btn-secondary">
            <RefreshCw size={14} />
            Refresh
          </button>
          <button className="btn-primary">
            <Download size={14} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "20px", background: "var(--bg-secondary)", padding: "4px", borderRadius: "10px", width: "fit-content" }}>
        {(["overview", "rankings", "backlinks", "emails"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 20px",
              borderRadius: "7px",
              border: "none",
              background: activeTab === tab ? "var(--bg-card)" : "transparent",
              color: activeTab === tab ? "var(--text-primary)" : "var(--text-muted)",
              fontSize: "13px",
              fontWeight: activeTab === tab ? "600" : "400",
              cursor: "pointer",
              transition: "all 0.2s",
              textTransform: "capitalize",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === "overview" && (
        <>
          {/* KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "20px" }}>
            {[
              { label: "Total Backlinks", value: "12,847", change: "+342", up: true, icon: Link2, color: "var(--accent)" },
              { label: "Avg. Keyword Rank", value: "#12", change: "↑ 8 pos", up: true, icon: TrendingUp, color: "var(--success)" },
              { label: "Index Rate", value: "68.4%", change: "+2.1%", up: true, icon: Globe, color: "var(--purple)" },
              { label: "Email Success", value: "94.2%", change: "-0.3%", up: false, icon: Mail, color: "var(--warning)" },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.label} className="stat-card">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <p style={{ margin: "0 0 6px", fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{s.label}</p>
                      <p style={{ margin: 0, fontSize: "26px", fontWeight: "700", color: "var(--text-primary)" }}>{s.value}</p>
                      <p style={{ margin: "4px 0 0", fontSize: "12px", color: s.up ? "var(--success)" : "var(--danger)", display: "flex", alignItems: "center", gap: "3px" }}>
                        {s.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                        {s.change} this period
                      </p>
                    </div>
                    <Icon size={20} color={s.color} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
                Backlink Growth
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={backlinkGrowth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,51,80,0.5)" />
                  <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="created" name="Created" fill="#3b82f6" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="indexed" name="Indexed" fill="#10b981" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
                Link Type Distribution
              </h3>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={linkTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {linkTypeData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {linkTypeData.map((item) => (
                  <div key={item.name} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <div style={{ width: "8px", height: "8px", borderRadius: "2px", background: item.color, flexShrink: 0 }} />
                    <span style={{ fontSize: "11px", color: "var(--text-muted)", flex: 1 }}>{item.name}</span>
                    <span style={{ fontSize: "11px", color: "var(--text-secondary)", fontWeight: "600" }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Rankings Tab */}
      {activeTab === "rankings" && (
        <>
          <div className="card" style={{ marginBottom: "16px" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
              Keyword Ranking History
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={rankingHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,51,80,0.5)" />
                <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis reversed tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} domain={[1, 60]} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="pos" name="Position" stroke="#3b82f6" strokeWidth={2} dot={{ fill: "#3b82f6", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Keyword</th>
                  <th>Current Rank</th>
                  <th>Previous</th>
                  <th>Change</th>
                  <th>Search Volume</th>
                  <th>URL</th>
                </tr>
              </thead>
              <tbody>
                {keywords.map((kw, i) => {
                  const change = kw.prev - kw.rank;
                  return (
                    <tr key={i}>
                      <td style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: "500" }}>{kw.keyword}</td>
                      <td>
                        <span style={{ fontSize: "16px", fontWeight: "700", color: kw.rank <= 10 ? "var(--success)" : kw.rank <= 20 ? "var(--warning)" : "var(--danger)" }}>
                          #{kw.rank}
                        </span>
                      </td>
                      <td style={{ fontSize: "13px", color: "var(--text-muted)" }}>#{kw.prev}</td>
                      <td>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: change > 0 ? "var(--success)" : "var(--danger)", display: "flex", alignItems: "center", gap: "3px" }}>
                          {change > 0 ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                          {Math.abs(change)}
                        </span>
                      </td>
                      <td style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{kw.volume.toLocaleString()}/mo</td>
                      <td style={{ fontSize: "12px", color: "var(--accent)" }}>{kw.url}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Backlinks Tab */}
      {activeTab === "backlinks" && (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
                Backlinks Created Over Time
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={backlinkGrowth}>
                  <defs>
                    <linearGradient id="blGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,51,80,0.5)" />
                  <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="created" name="Created" stroke="#3b82f6" fill="url(#blGrad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
                Index Rate Over Time
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={backlinkGrowth.map((d) => ({ ...d, rate: Math.round((d.indexed / d.created) * 100) }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(42,51,80,0.5)" />
                  <XAxis dataKey="week" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="rate" name="Index Rate %" stroke="#10b981" strokeWidth={2} dot={{ fill: "#10b981", r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}

      {/* Emails Tab */}
      {activeTab === "emails" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
              Email Account Stats
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              {[
                { label: "Total Created", value: 284, max: 300, color: "var(--accent)" },
                { label: "Successfully Verified", value: 268, max: 284, color: "var(--success)" },
                { label: "Currently Active", value: 241, max: 268, color: "var(--purple)" },
                { label: "Banned/Suspended", value: 12, max: 284, color: "var(--danger)" },
              ].map((s) => (
                <div key={s.label}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{s.label}</span>
                    <span style={{ fontSize: "13px", fontWeight: "600", color: s.color }}>{s.value}</span>
                  </div>
                  <div className="progress-bar">
                    <div style={{ height: "100%", borderRadius: "4px", background: s.color, width: `${(s.value / s.max) * 100}%`, transition: "width 0.5s" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
              Captcha Solving Stats
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {[
                { label: "Total Solved", value: "2,847", color: "var(--success)" },
                { label: "Success Rate", value: "98.7%", color: "var(--accent)" },
                { label: "Avg. Solve Time", value: "8.2 sec", color: "var(--purple)" },
                { label: "Cost Saved (vs manual)", value: "$142.35", color: "var(--warning)" },
                { label: "Failed Attempts", value: "37", color: "var(--danger)" },
              ].map((s) => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "var(--bg-secondary)", borderRadius: "8px" }}>
                  <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{s.label}</span>
                  <span style={{ fontSize: "14px", fontWeight: "700", color: s.color }}>{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
