"use client";

import { useState } from "react";
import {
  Settings,
  Shield,
  Globe,
  Key,
  Cpu,
  Bell,
  Save,
  RefreshCw,
  Plus,
  Trash2,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
  AlertTriangle,
} from "lucide-react";

const tabs = ["General", "Proxies", "Captcha", "API Keys", "Rate Limits", "Notifications"] as const;
type Tab = typeof tabs[number];

const proxies = [
  { id: 1, host: "192.168.1.100", port: 8080, type: "HTTP", status: "active", country: "US", speed: "45ms" },
  { id: 2, host: "10.0.0.50", port: 3128, type: "SOCKS5", status: "active", country: "UK", speed: "78ms" },
  { id: 3, host: "172.16.0.25", port: 8888, type: "HTTP", status: "inactive", country: "DE", speed: "N/A" },
  { id: 4, host: "proxy.provider.com", port: 9000, type: "Residential", status: "active", country: "US", speed: "120ms" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("General");
  const [showApiKeys, setShowApiKeys] = useState<Record<string, boolean>>({});
  const [settings, setSettings] = useState({
    appName: "RankFlow Pro",
    maxDailyLinks: 100,
    linkVelocityWarning: 80,
    manualApproval: false,
    dripFeed: true,
    autoRetry: true,
    retryAttempts: 3,
    openaiKey: "sk-proj-xxxxxxxxxxxxxxxxxxxx",
    captchaKey: "abc123def456ghi789",
    anticaptchaKey: "xyz987uvw654rst321",
    smtpHost: "smtp.gmail.com",
    smtpPort: "587",
    emailNotifications: true,
    desktopNotifications: true,
    notifyOnError: true,
    notifyOnComplete: true,
  });

  const toggleApiKey = (key: string) => {
    setShowApiKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div style={{ padding: "24px", maxWidth: "1100px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Settings
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            Configure RankFlow Pro to your preferences
          </p>
        </div>
        <button className="btn-primary">
          <Save size={14} />
          Save All Changes
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "20px" }}>
        {/* Sidebar Tabs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {tabs.map((tab) => {
            const icons: Record<Tab, React.ReactNode> = {
              General: <Settings size={14} />,
              Proxies: <Globe size={14} />,
              Captcha: <Shield size={14} />,
              "API Keys": <Key size={14} />,
              "Rate Limits": <Cpu size={14} />,
              Notifications: <Bell size={14} />,
            };
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`nav-item ${activeTab === tab ? "active" : ""}`}
                style={{ border: activeTab === tab ? "1px solid rgba(59,130,246,0.2)" : "1px solid transparent" }}
              >
                {icons[tab]}
                {tab}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div>
          {/* General */}
          {activeTab === "General" && (
            <div className="card">
              <h3 style={{ margin: "0 0 20px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                General Settings
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div>
                  <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px", fontWeight: "500" }}>
                    Application Name
                  </label>
                  <input className="input" value={settings.appName} onChange={(e) => setSettings({ ...settings, appName: e.target.value })} style={{ maxWidth: "300px" }} />
                </div>

                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "18px" }}>
                  <h4 style={{ margin: "0 0 14px", fontSize: "13px", fontWeight: "600", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    Automation Behavior
                  </h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {[
                      { key: "manualApproval", label: "Manual Approval Mode", desc: "Require manual approval before each posting task" },
                      { key: "dripFeed", label: "Drip-Feed by Default", desc: "Spread links evenly throughout the day" },
                      { key: "autoRetry", label: "Auto-Retry on Failure", desc: "Automatically retry failed tasks" },
                    ].map((item) => (
                      <div key={item.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <div>
                          <div style={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: "500" }}>{item.label}</div>
                          <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{item.desc}</div>
                        </div>
                        <label className="toggle">
                          <input
                            type="checkbox"
                            checked={settings[item.key as keyof typeof settings] as boolean}
                            onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                          />
                          <span className="toggle-slider" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "18px" }}>
                  <div>
                    <label style={{ fontSize: "13px", color: "var(--text-secondary)", display: "block", marginBottom: "6px", fontWeight: "500" }}>
                      Retry Attempts
                    </label>
                    <input
                      className="input"
                      type="number"
                      value={settings.retryAttempts}
                      onChange={(e) => setSettings({ ...settings, retryAttempts: parseInt(e.target.value) })}
                      style={{ maxWidth: "100px" }}
                      min={1}
                      max={10}
                    />
                    <p style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>Number of times to retry a failed task before giving up</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Proxies */}
          {activeTab === "Proxies" && (
            <div>
              <div className="card" style={{ marginBottom: "16px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                  <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                    Proxy Manager
                  </h3>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button className="btn-secondary" style={{ fontSize: "12px", padding: "6px 12px" }}>
                      <RefreshCw size={12} />
                      Test All
                    </button>
                    <button className="btn-primary" style={{ fontSize: "12px", padding: "6px 12px" }}>
                      <Plus size={12} />
                      Add Proxy
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "10px", marginBottom: "14px" }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Host / IP</label>
                    <input className="input" placeholder="192.168.1.1 or proxy.example.com" />
                  </div>
                  <div style={{ width: "100px" }}>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Port</label>
                    <input className="input" placeholder="8080" />
                  </div>
                  <div style={{ width: "130px" }}>
                    <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "5px" }}>Type</label>
                    <select className="input">
                      <option>HTTP</option>
                      <option>HTTPS</option>
                      <option>SOCKS4</option>
                      <option>SOCKS5</option>
                      <option>Residential</option>
                    </select>
                  </div>
                  <div style={{ display: "flex", alignItems: "flex-end" }}>
                    <button className="btn-primary" style={{ padding: "8px 14px" }}>
                      <Plus size={13} />
                      Add
                    </button>
                  </div>
                </div>

                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Host</th>
                        <th>Port</th>
                        <th>Type</th>
                        <th>Country</th>
                        <th>Speed</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {proxies.map((proxy) => (
                        <tr key={proxy.id}>
                          <td style={{ fontSize: "13px", color: "var(--text-primary)", fontFamily: "monospace" }}>{proxy.host}</td>
                          <td style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{proxy.port}</td>
                          <td><span className="badge badge-blue">{proxy.type}</span></td>
                          <td style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{proxy.country}</td>
                          <td style={{ fontSize: "13px", color: proxy.status === "active" ? "var(--success)" : "var(--text-muted)" }}>{proxy.speed}</td>
                          <td>
                            {proxy.status === "active" ? (
                              <span className="badge badge-success">Active</span>
                            ) : (
                              <span className="badge badge-danger">Inactive</span>
                            )}
                          </td>
                          <td>
                            <div style={{ display: "flex", gap: "6px" }}>
                              <button className="btn-secondary" style={{ padding: "4px 8px", fontSize: "12px" }}>
                                <RefreshCw size={11} />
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
              </div>
            </div>
          )}

          {/* Captcha */}
          {activeTab === "Captcha" && (
            <div className="card">
              <h3 style={{ margin: "0 0 20px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                Captcha Solver Configuration
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {[
                  { name: "2Captcha", key: "captchaKey", balance: "$4.82", status: "active", desc: "Recommended. Fast and reliable captcha solving service." },
                  { name: "Anti-Captcha", key: "anticaptchaKey", balance: "$2.10", status: "active", desc: "Alternative captcha solving service with competitive pricing." },
                ].map((solver) => (
                  <div key={solver.name} style={{ padding: "16px", background: "var(--bg-secondary)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "var(--success)" }} />
                        <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{solver.name}</span>
                        <span className="badge badge-success">Active</span>
                      </div>
                      <span style={{ fontSize: "13px", color: "var(--success)" }}>Balance: {solver.balance}</span>
                    </div>
                    <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 10px" }}>{solver.desc}</p>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <input
                        className="input"
                        type={showApiKeys[solver.key] ? "text" : "password"}
                        value={settings[solver.key as keyof typeof settings] as string}
                        onChange={(e) => setSettings({ ...settings, [solver.key]: e.target.value })}
                        style={{ flex: 1 }}
                      />
                      <button
                        onClick={() => toggleApiKey(solver.key)}
                        style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: "8px", padding: "8px 10px", cursor: "pointer", color: "var(--text-muted)" }}
                      >
                        {showApiKeys[solver.key] ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <button className="btn-secondary" style={{ padding: "8px 12px", fontSize: "12px" }}>
                        Test
                      </button>
                    </div>
                  </div>
                ))}

                <div style={{ padding: "14px 16px", background: "rgba(139,92,246,0.08)", borderRadius: "10px", border: "1px solid rgba(139,92,246,0.2)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <Cpu size={14} color="var(--purple)" />
                    <span style={{ fontSize: "14px", fontWeight: "600", color: "var(--purple)" }}>Built-in ML Solver (Beta)</span>
                    <span className="badge badge-warning">Beta</span>
                  </div>
                  <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 10px" }}>
                    Local machine learning captcha solver. No API costs. Works for simple image captchas.
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <label className="toggle">
                      <input type="checkbox" />
                      <span className="toggle-slider" />
                    </label>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>Enable as fallback solver</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* API Keys */}
          {activeTab === "API Keys" && (
            <div className="card">
              <h3 style={{ margin: "0 0 20px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                API Integrations
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  { name: "OpenAI API", key: "openaiKey", icon: "🤖", desc: "Used for AI blog content generation", status: "connected" },
                  { name: "SMTP Email", key: "smtpHost", icon: "📧", desc: "Email server for account verification", status: "connected" },
                ].map((api) => (
                  <div key={api.name} style={{ padding: "16px", background: "var(--bg-secondary)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                      <span style={{ fontSize: "20px" }}>{api.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{api.name}</div>
                        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{api.desc}</div>
                      </div>
                      <span className={`badge ${api.status === "connected" ? "badge-success" : "badge-danger"}`}>
                        {api.status}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <input
                        className="input"
                        type={showApiKeys[api.key] ? "text" : "password"}
                        value={settings[api.key as keyof typeof settings] as string}
                        onChange={(e) => setSettings({ ...settings, [api.key]: e.target.value })}
                        style={{ flex: 1 }}
                      />
                      <button
                        onClick={() => toggleApiKey(api.key)}
                        style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: "8px", padding: "8px 10px", cursor: "pointer", color: "var(--text-muted)" }}
                      >
                        {showApiKeys[api.key] ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                      <button className="btn-secondary" style={{ padding: "8px 12px", fontSize: "12px" }}>
                        Verify
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rate Limits */}
          {activeTab === "Rate Limits" && (
            <div className="card">
              <h3 style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                Rate Limiting & Safety Controls
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: "0 0 20px" }}>
                Configure limits to avoid triggering spam filters and maintain natural link velocity.
              </p>

              <div style={{ padding: "12px 16px", background: "rgba(245,158,11,0.08)", borderRadius: "8px", border: "1px solid rgba(245,158,11,0.2)", marginBottom: "20px", display: "flex", gap: "10px" }}>
                <AlertTriangle size={16} color="var(--warning)" style={{ flexShrink: 0, marginTop: "1px" }} />
                <p style={{ margin: 0, fontSize: "13px", color: "var(--text-secondary)" }}>
                  Aggressive link building can trigger Google penalties. Keep daily limits reasonable and use drip-feed mode for best results.
                </p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {[
                  { label: "Max Daily Backlinks", key: "maxDailyLinks", desc: "Maximum number of backlinks to create per day", max: 500, recommended: 100 },
                  { label: "Velocity Warning Threshold", key: "linkVelocityWarning", desc: "Show warning when daily links exceed this number", max: 500, recommended: 80 },
                ].map((item) => (
                  <div key={item.key}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                      <label style={{ fontSize: "13px", color: "var(--text-secondary)", fontWeight: "500" }}>{item.label}</label>
                      <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>Recommended: {item.recommended}</span>
                    </div>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <input
                        className="input"
                        type="range"
                        min={1}
                        max={item.max}
                        value={settings[item.key as keyof typeof settings] as number}
                        onChange={(e) => setSettings({ ...settings, [item.key]: parseInt(e.target.value) })}
                        style={{ flex: 1, accentColor: "var(--accent)", background: "transparent", border: "none", padding: "0" }}
                      />
                      <input
                        className="input"
                        type="number"
                        value={settings[item.key as keyof typeof settings] as number}
                        onChange={(e) => setSettings({ ...settings, [item.key]: parseInt(e.target.value) })}
                        style={{ width: "80px" }}
                      />
                    </div>
                    <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: "4px 0 0" }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "Notifications" && (
            <div className="card">
              <h3 style={{ margin: "0 0 20px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                Notification Preferences
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  { key: "emailNotifications", label: "Email Notifications", desc: "Receive daily summary reports via email" },
                  { key: "desktopNotifications", label: "Desktop Notifications", desc: "Show system notifications for important events" },
                  { key: "notifyOnError", label: "Notify on Errors", desc: "Alert when tasks fail or encounter errors" },
                  { key: "notifyOnComplete", label: "Notify on Campaign Complete", desc: "Alert when a campaign finishes all tasks" },
                ].map((item) => (
                  <div key={item.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", background: "var(--bg-secondary)", borderRadius: "10px", border: "1px solid var(--border)" }}>
                    <div>
                      <div style={{ fontSize: "14px", color: "var(--text-primary)", fontWeight: "500" }}>{item.label}</div>
                      <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>{item.desc}</div>
                    </div>
                    <label className="toggle">
                      <input
                        type="checkbox"
                        checked={settings[item.key as keyof typeof settings] as boolean}
                        onChange={(e) => setSettings({ ...settings, [item.key]: e.target.checked })}
                      />
                      <span className="toggle-slider" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
