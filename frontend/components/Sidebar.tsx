"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Shield, LayoutDashboard, FileSearch, Mic, Eye, Network, Map, Bot,
  BarChart3, FileText, Settings, LogOut, AlertTriangle, ChevronLeft, ChevronRight, Bell, Zap
} from "lucide-react";
import { useState } from "react";

const navSections = [
  {
    label: "CITIZEN TOOLS",
    items: [
      { icon: LayoutDashboard, label: "Overview",        href: "/dashboard" },
      { icon: FileSearch,      label: "Scam Scanner",   href: "/citizen/scam-scanner" },
      { icon: Mic,             label: "Voice Scanner",  href: "/citizen/voice-scanner" },
      { icon: Eye,             label: "Currency Check", href: "/citizen/currency-scanner" },
      { icon: Bot,             label: "AI Assistant",   href: "/chatbot" },
    ],
  },
  {
    label: "INTELLIGENCE",
    items: [
      { icon: Network,   label: "Fraud Graph",        href: "/graph" },
      { icon: Map,       label: "Geo Intelligence",   href: "/maps" },
      { icon: BarChart3, label: "Police Dashboard",   href: "/police" },
      { icon: FileText,  label: "Reports",            href: "/reports" },
    ],
  },
  {
    label: "SYSTEM",
    items: [
      { icon: Bell,     label: "Notifications", href: "/settings" },
      { icon: Settings, label: "Settings",      href: "/settings" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [alerts] = useState(3);

  return (
    <aside className="sidebar" style={{ width: collapsed ? 72 : 260, transition: "width 0.3s ease", position: "relative" }}>
      {/* Logo */}
      <div style={{ padding: collapsed ? "18px 12px" : "18px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 10, justifyContent: collapsed ? "center" : "flex-start" }}>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#10b981)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <Shield size={18} color="white" />
        </div>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1rem", lineHeight: 1 }}>
              <span style={{ color: "#60a5fa" }}>RAKSHAK</span>
              <span style={{ color: "#34d399" }}> AI</span>
            </div>
            <div style={{ fontSize: "0.62rem", color: "hsl(215,15%,38%)", marginTop: 2, letterSpacing: "0.04em" }}>SAFETY INTELLIGENCE</div>
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button onClick={() => setCollapsed(!collapsed)} style={{ position: "absolute", top: 24, right: -12, width: 24, height: 24, borderRadius: "50%", background: "hsl(220,22%,14%)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", zIndex: 10 }}>
        {collapsed ? <ChevronRight size={12} color="#60a5fa" /> : <ChevronLeft size={12} color="#60a5fa" />}
      </button>

      {/* Live status */}
      {!collapsed && (
        <div style={{ margin: "12px 14px", background: "rgba(34,197,94,0.07)", border: "1px solid rgba(34,197,94,0.18)", borderRadius: 10, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8 }}>
          <span className="status-dot status-online" />
          <span style={{ fontSize: "0.72rem", color: "#86efac", flex: 1 }}>10 AI Agents Online</span>
          {alerts > 0 && (
            <span style={{ fontSize: "0.65rem", background: "#ef4444", color: "white", borderRadius: 99, padding: "1px 6px", fontWeight: 700 }}>{alerts}</span>
          )}
        </div>
      )}

      {/* Navigation */}
      <nav style={{ flex: 1, padding: "6px 10px", overflowY: "auto" }}>
        {navSections.map((section) => (
          <div key={section.label} style={{ marginBottom: 6 }}>
            {!collapsed && (
              <div style={{ fontSize: "0.6rem", color: "hsl(215,15%,30%)", fontWeight: 700, letterSpacing: "0.1em", padding: "10px 6px 5px" }}>
                {section.label}
              </div>
            )}
            {section.items.map((item) => {
              const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
              return (
                <Link key={item.href + item.label} href={item.href}
                  className={`nav-link ${active ? "active" : ""}`}
                  style={{ justifyContent: collapsed ? "center" : "flex-start", padding: collapsed ? "10px" : "9px 12px", marginBottom: 2 }}
                  title={collapsed ? item.label : ""}>
                  <item.icon size={17} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Threat level */}
      {!collapsed && (
        <div style={{ margin: "0 14px 10px", background: "rgba(251,146,60,0.07)", border: "1px solid rgba(251,146,60,0.22)", borderRadius: 10, padding: "10px 12px" }}>
          <div style={{ fontSize: "0.62rem", color: "hsl(215,15%,40%)", marginBottom: 4, fontWeight: 700, letterSpacing: "0.06em" }}>NATIONAL THREAT LEVEL</div>
          <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#fb923c", display: "flex", alignItems: "center", gap: 5 }}>
            <AlertTriangle size={13} /> ELEVATED
          </div>
          <div className="progress-bar" style={{ marginTop: 7 }}>
            <div className="progress-fill" style={{ width: "68%", background: "linear-gradient(90deg,#f59e0b,#ef4444)" }} />
          </div>
        </div>
      )}

      {/* User */}
      <div style={{ padding: collapsed ? "12px" : "12px 14px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#7c3aed,#3b82f6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.82rem", fontWeight: 800 }}>A</div>
        {!collapsed && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: "0.8rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Admin Officer</div>
              <div style={{ fontSize: "0.65rem", color: "hsl(215,15%,40%)" }}>Cyber Cell · Level 5</div>
            </div>
            <button style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(215,15%,40%)", padding: 4 }} title="Logout">
              <LogOut size={15} />
            </button>
          </>
        )}
      </div>
    </aside>
  );
}
