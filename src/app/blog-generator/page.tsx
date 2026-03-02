"use client";

import { useState } from "react";
import {
  FileText,
  Zap,
  Send,
  Copy,
  RefreshCw,
  CheckCircle,
  Globe,
  Calendar,
  Tag,
  Plus,
  Eye,
  Edit3,
} from "lucide-react";

const platforms = [
  { name: "WordPress.com", icon: "🌐", status: "connected", posts: 45 },
  { name: "Blogger.com", icon: "📝", status: "connected", posts: 32 },
  { name: "Tumblr.com", icon: "🎨", status: "connected", posts: 28 },
  { name: "Medium.com", icon: "📖", status: "disconnected", posts: 0 },
  { name: "Weebly.com", icon: "🔧", status: "connected", posts: 15 },
  { name: "Wix.com", icon: "✨", status: "disconnected", posts: 0 },
];

const recentPosts = [
  { title: "10 Best SEO Tools for 2026", platform: "WordPress.com", date: "Mar 2, 2026", status: "published", links: 3 },
  { title: "How to Build Quality Backlinks Fast", platform: "Blogger.com", date: "Mar 1, 2026", status: "published", links: 2 },
  { title: "Complete Guide to Social Bookmarking", platform: "Tumblr.com", date: "Feb 28, 2026", status: "published", links: 4 },
  { title: "SEO Automation: The Future of Link Building", platform: "WordPress.com", date: "Feb 27, 2026", status: "published", links: 2 },
  { title: "Top 20 Free Backlink Sites", platform: "Weebly.com", date: "Feb 26, 2026", status: "scheduled", links: 5 },
];

const niches = [
  "SEO & Digital Marketing",
  "Technology & Software",
  "Health & Wellness",
  "Finance & Business",
  "Travel & Lifestyle",
  "E-commerce",
  "Custom...",
];

export default function BlogGeneratorPage() {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [activeTab, setActiveTab] = useState<"generate" | "posts" | "platforms">("generate");
  const [form, setForm] = useState({
    keyword: "",
    niche: "SEO & Digital Marketing",
    wordCount: "800",
    tone: "professional",
    targetUrl: "",
    anchorText: "",
    platforms: ["WordPress.com", "Blogger.com"],
  });

  const [generatedContent, setGeneratedContent] = useState("");

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      setGeneratedContent(`# 10 Proven Strategies to Build Quality Backlinks in 2026

Building high-quality backlinks remains one of the most effective ways to improve your website's search engine rankings. In this comprehensive guide, we'll explore the most effective strategies for ${form.keyword || "link building"} that actually work in 2026.

## Why Backlinks Still Matter

Despite constant algorithm updates, backlinks continue to be a critical ranking factor for Google and other search engines. A strong backlink profile signals to search engines that your content is valuable and trustworthy.

## Strategy 1: Social Bookmarking

Social bookmarking sites like Reddit, Digg, and Delicious allow you to share your content with a wider audience while building valuable backlinks. Focus on high-DA sites for maximum impact.

## Strategy 2: Guest Blogging

Contributing high-quality articles to authoritative blogs in your niche is one of the most effective ways to earn quality backlinks. Always prioritize relevance over quantity.

## Strategy 3: Web 2.0 Properties

Creating content on platforms like WordPress.com, Blogger, and Tumblr allows you to build a network of supporting sites that link back to your main website.

## Conclusion

Implementing these strategies consistently will help you build a strong backlink profile that improves your search rankings over time. Remember to focus on quality over quantity and always provide value to your readers.

[Learn more about ${form.anchorText || "SEO automation"}](${form.targetUrl || "https://yoursite.com"})`);
    }, 2500);
  };

  return (
    <div style={{ padding: "24px", maxWidth: "1200px" }} className="animate-fade-in">
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
        <div>
          <h1 style={{ fontSize: "22px", fontWeight: "700", color: "var(--text-primary)", margin: 0 }}>
            Blog Generator
          </h1>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: "4px 0 0" }}>
            AI-powered blog content creation and auto-posting
          </p>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn-secondary">
            <Calendar size={14} />
            Schedule Posts
          </button>
          <button className="btn-primary">
            <Plus size={14} />
            New Post
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "4px", marginBottom: "20px", background: "var(--bg-secondary)", padding: "4px", borderRadius: "10px", width: "fit-content" }}>
        {(["generate", "posts", "platforms"] as const).map((tab) => (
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
            {tab === "generate" ? "✨ Generate" : tab === "posts" ? "📄 Recent Posts" : "🌐 Platforms"}
          </button>
        ))}
      </div>

      {/* Generate Tab */}
      {activeTab === "generate" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          {/* Form */}
          <div className="card">
            <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
              Content Settings
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                  Target Keyword / Topic
                </label>
                <input
                  className="input"
                  placeholder="e.g. best SEO tools 2026"
                  value={form.keyword}
                  onChange={(e) => setForm({ ...form, keyword: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                  Niche / Category
                </label>
                <select className="input" value={form.niche} onChange={(e) => setForm({ ...form, niche: e.target.value })}>
                  {niches.map((n) => <option key={n}>{n}</option>)}
                </select>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                <div>
                  <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                    Word Count
                  </label>
                  <select className="input" value={form.wordCount} onChange={(e) => setForm({ ...form, wordCount: e.target.value })}>
                    <option value="400">400 words</option>
                    <option value="600">600 words</option>
                    <option value="800">800 words</option>
                    <option value="1200">1200 words</option>
                    <option value="2000">2000 words</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                    Writing Tone
                  </label>
                  <select className="input" value={form.tone} onChange={(e) => setForm({ ...form, tone: e.target.value })}>
                    <option value="professional">Professional</option>
                    <option value="casual">Casual</option>
                    <option value="informative">Informative</option>
                    <option value="persuasive">Persuasive</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                  Target URL (for backlink)
                </label>
                <input
                  className="input"
                  placeholder="https://yoursite.com/page"
                  value={form.targetUrl}
                  onChange={(e) => setForm({ ...form, targetUrl: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "6px" }}>
                  Anchor Text
                </label>
                <input
                  className="input"
                  placeholder="e.g. best SEO automation tool"
                  value={form.anchorText}
                  onChange={(e) => setForm({ ...form, anchorText: e.target.value })}
                />
              </div>

              <div>
                <label style={{ fontSize: "12px", color: "var(--text-muted)", display: "block", marginBottom: "8px" }}>
                  Post To Platforms
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {platforms.filter((p) => p.status === "connected").map((p) => {
                    const selected = form.platforms.includes(p.name);
                    return (
                      <button
                        key={p.name}
                        onClick={() => {
                          setForm({
                            ...form,
                            platforms: selected
                              ? form.platforms.filter((x) => x !== p.name)
                              : [...form.platforms, p.name],
                          });
                        }}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "20px",
                          border: `1px solid ${selected ? "var(--accent)" : "var(--border)"}`,
                          background: selected ? "rgba(59,130,246,0.15)" : "transparent",
                          color: selected ? "var(--accent)" : "var(--text-muted)",
                          fontSize: "12px",
                          cursor: "pointer",
                          transition: "all 0.2s",
                        }}
                      >
                        {p.icon} {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                className="btn-primary"
                onClick={handleGenerate}
                disabled={generating}
                style={{ opacity: generating ? 0.7 : 1, justifyContent: "center", padding: "12px" }}
              >
                {generating ? (
                  <>
                    <RefreshCw size={14} className="spinner" />
                    Generating with AI...
                  </>
                ) : (
                  <>
                    <Zap size={14} />
                    Generate & Post
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
              <h3 style={{ margin: 0, fontSize: "15px", fontWeight: "600", color: "var(--text-primary)" }}>
                Content Preview
              </h3>
              {generated && (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="btn-secondary" style={{ padding: "5px 10px", fontSize: "12px" }}>
                    <Copy size={12} />
                    Copy
                  </button>
                  <button className="btn-secondary" style={{ padding: "5px 10px", fontSize: "12px" }}>
                    <Edit3 size={12} />
                    Edit
                  </button>
                  <button className="btn-primary" style={{ padding: "5px 10px", fontSize: "12px" }}>
                    <Send size={12} />
                    Post Now
                  </button>
                </div>
              )}
            </div>

            {generating && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "300px", gap: "16px" }}>
                <div style={{
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                  border: "3px solid var(--border)",
                  borderTopColor: "var(--accent)",
                  animation: "spin 1s linear infinite",
                }} />
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>AI is writing your blog post...</p>
              </div>
            )}

            {!generating && !generated && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "300px", gap: "12px" }}>
                <FileText size={40} color="var(--border)" />
                <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Fill in the form and click Generate</p>
              </div>
            )}

            {generated && generatedContent && (
              <div style={{
                background: "var(--bg-secondary)",
                borderRadius: "8px",
                padding: "16px",
                maxHeight: "400px",
                overflowY: "auto",
                fontSize: "13px",
                lineHeight: "1.7",
                color: "var(--text-secondary)",
                whiteSpace: "pre-wrap",
              }}>
                {generatedContent}
              </div>
            )}

            {generated && (
              <div style={{ marginTop: "12px", padding: "10px 14px", background: "rgba(16,185,129,0.1)", borderRadius: "8px", border: "1px solid rgba(16,185,129,0.2)", display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle size={14} color="var(--success)" />
                <span style={{ fontSize: "13px", color: "var(--success)" }}>
                  Ready to post to {form.platforms.length} platform{form.platforms.length !== 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Recent Posts Tab */}
      {activeTab === "posts" && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Platform</th>
                <th>Backlinks</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentPosts.map((post, i) => (
                <tr key={i}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <FileText size={13} color="var(--accent)" />
                      <span style={{ fontSize: "13px", color: "var(--text-primary)", fontWeight: "500" }}>{post.title}</span>
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>{post.platform}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: "13px", color: "var(--accent)", fontWeight: "600" }}>{post.links}</span>
                  </td>
                  <td>
                    <span className={`badge ${post.status === "published" ? "badge-success" : "badge-warning"}`}>
                      {post.status}
                    </span>
                  </td>
                  <td style={{ fontSize: "12px", color: "var(--text-muted)" }}>{post.date}</td>
                  <td>
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button className="btn-secondary" style={{ padding: "4px 8px", fontSize: "12px" }}>
                        <Eye size={11} />
                      </button>
                      <button className="btn-secondary" style={{ padding: "4px 8px", fontSize: "12px" }}>
                        <Edit3 size={11} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Platforms Tab */}
      {activeTab === "platforms" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
          {platforms.map((p) => (
            <div key={p.name} className="card" style={{ borderColor: p.status === "connected" ? "rgba(16,185,129,0.3)" : "var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "24px" }}>{p.icon}</span>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{p.name}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{p.posts} posts made</div>
                  </div>
                </div>
                <span className={`badge ${p.status === "connected" ? "badge-success" : "badge-danger"}`}>
                  {p.status}
                </span>
              </div>
              <button className={p.status === "connected" ? "btn-secondary" : "btn-primary"} style={{ width: "100%", justifyContent: "center" }}>
                {p.status === "connected" ? (
                  <><Globe size={13} /> Manage</>
                ) : (
                  <><Plus size={13} /> Connect</>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
