"use client";

import { useState } from "react";
import {
  Mail,
  Plus,
  RefreshCw,
  Copy,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  EyeOff,
  Zap,
  Shield,
  Download,
  Search,
} from "lucide-react";

const emails = [
  { id: 1, email: "user4821@gmail.com", password: "P@ss#4821", provider: "Gmail", created: "Mar 2, 2026", status: "active", usedFor: "Reddit, Digg", verified: true },
  { id: 2, email: "seobot2847@outlook.com", password: "Xk9#mP2847", provider: "Outlook", created: "Mar 1, 2026", status: "active", usedFor: "WordPress.com", verified: true },
  { id: 3, email: "rankflow_9123@yahoo.com", password: "Yt7$nQ9123", provider: "Yahoo", created: "Mar 1, 2026", status: "active", usedFor: "Blogger.com", verified: true },
  { id: 4, email: "linkbuild_5544@proton.me", password: "Wz3@kR5544", provider: "ProtonMail", created: "Feb 28, 2026", status: "active", usedFor: "Tumblr, Medium", verified: true },
  { id: 5, email: "seo_auto_7731@gmail.com", password: "Lp8!vS7731", provider: "Gmail", created: "Feb 28, 2026", status: "banned", usedFor: "StumbleUpon", verified: false },
  { id: 6, email: "backlink_3392@outlook.com", password: "Mn5#tU3392", provider: "Outlook", created: "Feb 27, 2026", status: "active", usedFor: "Delicious", verified: true },
  { id: 7, email: "rankpro_8821@gmail.com", password: "Qr2@wX8821", provider: "Gmail", created: "Feb 27, 2026", status: "pending", usedFor: "Not assigned", verified: false },
  { id: 8, email: "seoflow_1147@yahoo.com", password: "Jk6$yZ1147", provider: "Yahoo", created: "Feb 26, 2026", status: "active", usedFor: "Diigo, Scoop.it", verified: true },
];

const providerColors: Record<string, string> = {
  Gmail: "var(--danger)",
  Outlook: "var(--accent)",
  Yahoo: "var(--purple)",
  ProtonMail: "var(--success)",
};

export default function EmailsPage() {
  const [showPasswords, setShowPasswords] = useState<Record<number, boolean>>({});
  const [generating, setGenerating] = useState(false);
  const [genCount, setGenCount] = useState(5);
  const [genProvider, setGenProvider] = useState("gmail");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const togglePassword = (id: number) => {
    setShowPasswords((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 2000);
  };

  const filtered = emails.filter((e) => {
    const matchSearch = e.email.includes(search) || e.usedFor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "all" || e.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const active = emails.filter((e) => e.status === "active").length;
  const verified = emails.filter((e) => e.verified).length;
  const banned = emails.filter((e) => e.status === "banned").length;

  return (
    <div style={{ padding: "24px", maxWidth: "1200px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Email Accounts
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Manage auto-generated email accounts for site registrations
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-secondary">
            <Download size={14} />
            Export
          </button>
          <button className="btn-primary">
            <Plus size={14} />
            Add Manual
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "14px", marginBottom: "20px" }}>
        {[
          { label: "Total Accounts", value: emails.length, color: "var(--accent)", icon: Mail },
          { label: "Active", value: active, color: "var(--success)", icon: CheckCircle },
          { label: "Verified", value: verified, color: "var(--purple)", icon: Shield },
          { label: "Banned", value: banned, color: "var(--danger)", icon: XCircle },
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

      {/* Auto-Generate Panel */}
      <div className="card" style={{ marginBottom: "20px", borderColor: "rgba(59,130,246,0.3)" }}>
        <h3 style={{ margin: "0 0 14px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
          Auto-Generate Email Accounts
        </h3>
        <div style={{ display: "flex", gap: "12px", alignItems: "flex-end", flexWrap: "wrap" }}>
          <div>
            <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>
              Number of Accounts
            </label>
            <input
              className="input"
              type="number"
              value={genCount}
              onChange={(e) => setGenCount(parseInt(e.target.value))}
              style={{ width: "100px" }}
              min={1}
              max={50}
            />
          </div>
          <div>
            <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>
              Email Provider
            </label>
            <select className="input" style={{ width: "160px" }} value={genProvider} onChange={(e) => setGenProvider(e.target.value)}>
              <option value="gmail">Gmail (via API)</option>
              <option value="outlook">Outlook</option>
              <option value="yahoo">Yahoo</option>
              <option value="proton">ProtonMail</option>
              <option value="temp">Temp Mail (instant)</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>
              Captcha Solving
            </label>
            <select className="input" style={{ width: "160px" }}>
              <option>2Captcha (auto)</option>
              <option>Anti-Captcha</option>
              <option>Manual</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>
              Use Proxy
            </label>
            <select className="input" style={{ width: "140px" }}>
              <option>Rotating Proxy</option>
              <option>Residential</option>
              <option>No Proxy</option>
            </select>
          </div>
          <button
            className="btn-primary"
            onClick={handleGenerate}
            disabled={generating}
            style={{ opacity: generating ? 0.7 : 1 }}
          >
            {generating ? (
              <>
                <RefreshCw size={14} className="spinner" />
                Creating...
              </>
            ) : (
              <>
                <Zap size={14} />
                Generate {genCount} Accounts
              </>
            )}
          </button>
        </div>

        {generating && (
          <div style={{ marginTop: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Creating accounts...</span>
              <span style={{ fontSize: "12px", color: "var(--accent)" }}>2 / {genCount}</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(2 / genCount) * 100}%` }} />
            </div>
            <div style={{ display: "flex", gap: "16px", marginTop: "6px" }}>
              <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>● Filling registration form</span>
              <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>● Solving captcha</span>
              <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>● Verifying email</span>
            </div>
          </div>
        )}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "16px" }}>
        <div style={{ position: "relative", flex: 1 }}>
          <Search size={14} style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            className="input"
            style={{ paddingLeft: "32px" }}
            placeholder="Search emails..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="input" style={{ width: "150px" }} value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="banned">Banned</option>
        </select>
        <select className="input" style={{ width: "150px" }}>
          <option>All Providers</option>
          <option>Gmail</option>
          <option>Outlook</option>
          <option>Yahoo</option>
          <option>ProtonMail</option>
        </select>
      </div>

      {/* Email Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Email Address</th>
              <th>Password</th>
              <th>Provider</th>
              <th>Used For</th>
              <th>Verified</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((email) => (
              <tr key={email.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Mail size={13} color={providerColors[email.provider] || "var(--accent)"} />
                    <span style={{ fontSize: "13px", color: "var(--text-primary)", fontFamily: "monospace" }}>
                      {email.email}
                    </span>
                  </div>
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)", fontFamily: "monospace" }}>
                      {showPasswords[email.id] ? email.password : "••••••••••"}
                    </span>
                    <button
                      onClick={() => togglePassword(email.id)}
                      style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "2px" }}
                    >
                      {showPasswords[email.id] ? <EyeOff size={12} /> : <Eye size={12} />}
                    </button>
                    <button
                      style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: "2px" }}
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                </td>
                <td>
                  <span style={{ fontSize: "13px", fontWeight: "600", color: providerColors[email.provider] || "var(--text-secondary)" }}>
                    {email.provider}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{email.usedFor}</span>
                </td>
                <td>
                  {email.verified ? (
                    <CheckCircle size={14} color="var(--success)" />
                  ) : (
                    <Clock size={14} color="var(--warning)" />
                  )}
                </td>
                <td>
                  <span className={`badge ${email.status === "active" ? "badge-success" : email.status === "banned" ? "badge-danger" : "badge-warning"}`}>
                    {email.status}
                  </span>
                </td>
                <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>{email.created}</td>
                <td>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button className="btn-secondary" style={{ padding: "4px 8px", fontSize: "12px" }}>
                      <Copy size={11} />
                    </button>
                    <button className="btn-danger" style={{ padding: "4px 8px", fontSize: "12px" }}>
                      <Trash2 size={11} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Captcha Status */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "20px" }}>
        <div className="card">
          <h3 style={{ margin: "0 0 14px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
            Captcha Solver Status
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { name: "2Captcha", balance: "$4.82", solved: 1923, status: "active" },
              { name: "Anti-Captcha", balance: "$2.10", solved: 847, status: "active" },
              { name: "Built-in ML Solver", balance: "N/A", solved: 234, status: "beta" },
            ].map((solver) => (
              <div key={solver.name} style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 12px",
                background: "var(--bg-secondary)",
                borderRadius: "8px",
                border: "1px solid var(--border)",
              }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: solver.status === "active" ? "var(--success)" : "var(--warning)", flexShrink: 0 }} />
                <span style={{ fontSize: "13px", color: "var(--text-primary)", flex: 1 }}>{solver.name}</span>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Balance: {solver.balance}</span>
                <span style={{ fontSize: "12px", color: "var(--success)" }}>{solver.solved.toLocaleString()} solved</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ margin: "0 0 14px", fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>
            Account Creation Stats
          </h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { label: "Success Rate", value: "94.2%", color: "var(--success)" },
              { label: "Avg. Creation Time", value: "45 sec", color: "var(--accent)" },
              { label: "Captcha Solve Rate", value: "98.7%", color: "var(--purple)" },
              { label: "Accounts Today", value: "12", color: "var(--warning)" },
            ].map((stat) => (
              <div key={stat.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{stat.label}</span>
                <span style={{ fontSize: "14px", fontWeight: "700", color: stat.color }}>{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
