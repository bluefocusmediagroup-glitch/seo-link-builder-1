"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Target,
  Link2,
  Globe,
  FileText,
  Calendar,
  Mail,
  BarChart3,
  Settings,
  Zap,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/campaigns", icon: Target, label: "Campaigns" },
  { href: "/backlinks", icon: Link2, label: "Backlinks" },
  { href: "/scrape-sites", icon: Globe, label: "Scrape Sites" },
  { href: "/blog-generator", icon: FileText, label: "Blog Generator" },
  { href: "/scheduler", icon: Calendar, label: "Scheduler" },
  { href: "/emails", icon: Mail, label: "Emails" },
  { href: "/reports", icon: BarChart3, label: "Reports" },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      style={{
        width: "220px",
        minWidth: "220px",
        background: "var(--bg-secondary)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "sticky",
        top: 0,
        overflow: "hidden",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "20px 16px",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <div
          style={{
            width: "32px",
            height: "32px",
            background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Zap size={18} color="white" />
        </div>
        <div>
          <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)", lineHeight: 1.2 }}>
            RankFlow
          </div>
          <div style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "600", letterSpacing: "1px" }}>
            PRO
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 10px", overflowY: "auto" }}>
        <div style={{ marginBottom: "6px" }}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: "700",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              padding: "4px 8px",
              marginBottom: "4px",
            }}
          >
            Main
          </div>
          {navItems.slice(0, 3).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`nav-item ${isActive ? "active" : ""}`}>
                <Icon size={16} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <ChevronRight size={12} />}
              </Link>
            );
          })}
        </div>

        <div style={{ marginBottom: "6px", marginTop: "12px" }}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: "700",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              padding: "4px 8px",
              marginBottom: "4px",
            }}
          >
            Automation
          </div>
          {navItems.slice(3, 7).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`nav-item ${isActive ? "active" : ""}`}>
                <Icon size={16} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <ChevronRight size={12} />}
              </Link>
            );
          })}
        </div>

        <div style={{ marginTop: "12px" }}>
          <div
            style={{
              fontSize: "10px",
              fontWeight: "700",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "1px",
              padding: "4px 8px",
              marginBottom: "4px",
            }}
          >
            System
          </div>
          {navItems.slice(7).map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`nav-item ${isActive ? "active" : ""}`}>
                <Icon size={16} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {isActive && <ChevronRight size={12} />}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Status indicator */}
      <div
        style={{
          padding: "12px 16px",
          borderTop: "1px solid var(--border)",
          background: "rgba(16, 185, 129, 0.05)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--success)",
              boxShadow: "0 0 6px var(--success)",
            }}
          />
          <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>System Active</span>
        </div>
        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
          3 tasks running
        </div>
      </div>
    </aside>
  );
}
