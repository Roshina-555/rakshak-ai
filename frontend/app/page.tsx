"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, Eye, Mic, FileSearch, Network, Map, Bot, BarChart3, ChevronRight, AlertTriangle, TrendingUp, Users, Clock } from "lucide-react";

const stats = [
  { label: "Fraud Cases Analyzed", value: "2.4M+", icon: FileSearch, color: "#60a5fa" },
  { label: "Scam Networks Detected", value: "18,600+", icon: Network, color: "#34d399" },
  { label: "Citizens Protected", value: "9.7M+", icon: Shield, color: "#a78bfa" },
  { label: "Real-Time Alerts Sent", value: "1.2M+", icon: AlertTriangle, color: "#fb923c" },
];

const modules = [
  { icon: FileSearch, title: "Scam Scanner", desc: "Analyze SMS, WhatsApp, emails, URLs & PDFs for fraud patterns with explainable AI risk scores.", href: "/citizen/scam-scanner", color: "#60a5fa", badge: "NLP + LLM" },
  { icon: Mic, title: "Voice Intelligence", desc: "Detect deepfake voices, AI-generated speech, government impersonation & fear manipulation tactics.", href: "/citizen/voice-scanner", color: "#a78bfa", badge: "Whisper AI" },
  { icon: Eye, title: "Currency Scanner", desc: "Upload Indian currency images — AI verifies watermarks, security threads & OVI features.", href: "/citizen/currency-scanner", color: "#34d399", badge: "YOLOv11 + CV" },
  { icon: Network, title: "Fraud Knowledge Graph", desc: "Interactive Neo4j graph revealing fraud rings, money mule networks & hidden criminal connections.", href: "/graph", color: "#f59e0b", badge: "Neo4j + GNN" },
  { icon: Map, title: "Geo Intelligence", desc: "Live fraud heatmaps, scam cluster analysis, district risk scores & nearest cyber cell locator.", href: "/maps", color: "#fb923c", badge: "GeoPandas" },
  { icon: Bot, title: "AI Legal Assistant", desc: "RAG-powered chatbot trained on RBI, CERT-In, IT Act, BNS & NCRP guidelines.", href: "/chatbot", color: "#ec4899", badge: "RAG + LangChain" },
  { icon: BarChart3, title: "Police Dashboard", desc: "Real-time analytics, live complaint feeds, fraud trend analysis & investigation recommendations.", href: "/police", color: "#06b6d4", badge: "Admin Only" },
  { icon: Users, title: "Multi-Agent AI", desc: "10 specialized AI agents coordinated by LangGraph for end-to-end automated intelligence.", href: "/dashboard", color: "#8b5cf6", badge: "LangGraph" },
];

const recentAlerts = [
  { type: "CRITICAL", msg: "Digital Arrest Scam cluster detected — Mumbai North zone", time: "2m ago", color: "#f87171" },
  { type: "HIGH", msg: "Voice cloning impersonating RBI officials — 847 calls intercepted", time: "8m ago", color: "#fb923c" },
  { type: "HIGH", msg: "Counterfeit ₹500 notes — serial range detected in Tamil Nadu", time: "15m ago", color: "#fb923c" },
  { type: "MEDIUM", msg: "Investment scam campaign via WhatsApp targeting senior citizens", time: "31m ago", color: "#fbbf24" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-grid" style={{ background: "hsl(220,27%,4%)" }}>
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(52,211,153,0.06) 0%, transparent 70%)" }} />
      </div>

      {/* Navbar */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, borderBottom: "1px solid rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", background: "rgba(8,12,25,0.9)", padding: "0 40px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#10b981)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={18} color="white" />
          </div>
          <div>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>
              <span style={{ color: "#60a5fa" }}>RAKSHAK</span>
              <span style={{ color: "#34d399" }}> AI</span>
            </span>
          </div>
          <span className="badge badge-blue" style={{ marginLeft: 8 }}>v2.0 BETA</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/citizen/scam-scanner" className="btn-ghost" style={{ padding: "7px 16px", fontSize: "0.8rem" }}>Scam Scanner</Link>
          <Link href="/maps" className="btn-ghost" style={{ padding: "7px 16px", fontSize: "0.8rem" }}>Fraud Map</Link>
          <Link href="/auth/login" className="btn-ghost" style={{ padding: "7px 16px", fontSize: "0.8rem" }}>Login</Link>
          <Link href="/auth/signup" className="btn-primary" style={{ padding: "7px 18px", fontSize: "0.8rem" }}>Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: "100px 40px 80px", textAlign: "center", maxWidth: 1100, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
            <span className="badge badge-red" style={{ padding: "6px 16px", fontSize: "0.8rem" }}>
              <span className="status-dot status-online" style={{ marginRight: 6 }}></span>
              LIVE — Real-Time Fraud Intelligence
            </span>
          </div>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 900, marginBottom: 24, lineHeight: 1.05 }}>
            India&apos;s Most Advanced<br />
            <span className="gradient-text">AI-Powered Fraud</span><br />
            Intelligence Platform
          </h1>
          <p style={{ fontSize: "1.15rem", color: "hsl(215,20%,65%)", maxWidth: 680, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Protecting 1.4 billion citizens from digital arrest scams, counterfeit currency, deepfake voice fraud, and organized crime networks using multi-agent AI, computer vision, and geospatial intelligence.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/citizen/scam-scanner" className="btn-primary" style={{ padding: "13px 28px", fontSize: "0.95rem" }}>
              <Shield size={18} /> Scan for Scams Free
            </Link>
            <Link href="/police" className="btn-accent" style={{ padding: "13px 28px", fontSize: "0.95rem" }}>
              <BarChart3 size={18} /> Police Dashboard
            </Link>
            <Link href="/maps" className="btn-ghost" style={{ padding: "13px 28px", fontSize: "0.95rem" }}>
              <Map size={18} /> Live Fraud Map
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Live Alert Ticker */}
      <div style={{ background: "rgba(239,68,68,0.08)", borderTop: "1px solid rgba(239,68,68,0.2)", borderBottom: "1px solid rgba(239,68,68,0.2)", padding: "10px 40px", display: "flex", alignItems: "center", gap: 16, overflow: "hidden" }}>
        <span style={{ background: "#ef4444", color: "white", padding: "3px 10px", borderRadius: 6, fontSize: "0.7rem", fontWeight: 700, flexShrink: 0 }}>LIVE</span>
        <div style={{ display: "flex", gap: 40, animation: "none" }}>
          {recentAlerts.map((a, i) => (
            <span key={i} style={{ fontSize: "0.8rem", color: a.color, whiteSpace: "nowrap", display: "flex", gap: 8 }}>
              <span style={{ background: `${a.color}22`, padding: "1px 8px", borderRadius: 4, border: `1px solid ${a.color}44`, fontSize: "0.7rem", fontWeight: 700 }}>{a.type}</span>
              {a.msg}
              <span style={{ color: "hsl(215,15%,45%)" }}>{a.time}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section style={{ padding: "60px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
          {stats.map((s, i) => (
            <motion.div key={i} className="stat-card card-glow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} style={{ padding: 24 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: `${s.color}18`, border: `1px solid ${s.color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <s.icon size={20} color={s.color} />
                </div>
                <TrendingUp size={14} color="#34d399" />
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif", color: s.color }}>{s.value}</div>
              <div style={{ fontSize: "0.8rem", color: "hsl(215,20%,55%)", marginTop: 4 }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Modules Grid */}
      <section style={{ padding: "20px 40px 80px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: "2rem", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, marginBottom: 12 }}>8 Integrated Intelligence Modules</h2>
          <p style={{ color: "hsl(215,20%,60%)", fontSize: "0.95rem" }}>Each module powered by specialized AI agents working in concert</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
          {modules.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Link href={m.href} style={{ textDecoration: "none", display: "block" }}>
                <div className="stat-card card-glow" style={{ height: "100%", cursor: "pointer" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                    <div style={{ width: 46, height: 46, borderRadius: 12, background: `${m.color}18`, border: `1px solid ${m.color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <m.icon size={22} color={m.color} />
                    </div>
                    <span style={{ background: `${m.color}18`, color: m.color, padding: "3px 8px", borderRadius: 6, fontSize: "0.68rem", fontWeight: 700, border: `1px solid ${m.color}33` }}>{m.badge}</span>
                  </div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 8, color: "white" }}>{m.title}</h3>
                  <p style={{ fontSize: "0.82rem", color: "hsl(215,20%,58%)", lineHeight: 1.6 }}>{m.desc}</p>
                  <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 4, fontSize: "0.8rem", color: m.color }}>
                    Open Module <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "30px 40px", textAlign: "center" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
          <Shield size={16} color="#60a5fa" />
          <span style={{ fontWeight: 700, color: "#60a5fa" }}>RAKSHAK AI</span>
          <span style={{ color: "hsl(215,15%,40%)" }}>|</span>
          <span style={{ fontSize: "0.8rem", color: "hsl(215,15%,45%)" }}>Smart India Hackathon 2024 — Public Safety Intelligence</span>
        </div>
        <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,35%)" }}>
          Built for MHA · CERT-In · RBI · NCRP · CyberDost · Indian Law Enforcement
        </p>
      </footer>
    </main>
  );
}
