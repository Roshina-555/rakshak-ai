"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import {
  Shield, AlertTriangle, TrendingUp, Users, FileText, Zap, Activity,
  CheckCircle2, Clock, Eye, Bot, Network, Map, Mic, BarChart3, Globe
} from "lucide-react";

// ─── MOCK DATA ──────────────────────────────────────────────────────────────
const weeklyData = [
  { day: "Mon", scams: 342, voice: 89, currency: 23, arrests: 12 },
  { day: "Tue", scams: 418, voice: 112, currency: 31, arrests: 19 },
  { day: "Wed", scams: 287, voice: 76, currency: 18, arrests: 9 },
  { day: "Thu", scams: 529, voice: 143, currency: 45, arrests: 27 },
  { day: "Fri", scams: 611, voice: 198, currency: 52, arrests: 34 },
  { day: "Sat", scams: 487, voice: 134, currency: 39, arrests: 21 },
  { day: "Sun", scams: 356, voice: 97, currency: 27, arrests: 15 },
];

const scamTypes = [
  { type: "Digital Arrest", count: 1842, color: "#f87171" },
  { type: "Phishing", count: 1431, color: "#fb923c" },
  { type: "Investment Scam", count: 987, color: "#fbbf24" },
  { type: "Voice Cloning", count: 743, color: "#a78bfa" },
  { type: "Fake CBI/RBI", count: 612, color: "#60a5fa" },
  { type: "OTP Fraud", count: 534, color: "#34d399" },
  { type: "Crypto Scam", count: 398, color: "#ec4899" },
];

const pieData = [
  { name: "Critical", value: 18, color: "#f87171" },
  { name: "High", value: 34, color: "#fb923c" },
  { name: "Medium", value: 29, color: "#fbbf24" },
  { name: "Low", value: 19, color: "#34d399" },
];

const hourlyActivity = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  alerts: Math.floor(Math.random() * 120 + 20),
}));

const AGENTS = [
  { name: "OCR Agent", icon: Eye, status: "active", tasks: 142, color: "#60a5fa" },
  { name: "NLP Scam Agent", icon: FileText, status: "active", tasks: 891, color: "#34d399" },
  { name: "Speech Analysis", icon: Mic, status: "active", tasks: 203, color: "#a78bfa" },
  { name: "CV Currency", icon: Eye, status: "idle", tasks: 67, color: "#fbbf24" },
  { name: "Graph Intel", icon: Network, status: "active", tasks: 34, color: "#fb923c" },
  { name: "Geo Intel", icon: Map, status: "active", tasks: 58, color: "#ec4899" },
  { name: "RAG Knowledge", icon: Bot, status: "active", tasks: 412, color: "#06b6d4" },
  { name: "Risk Assessment", icon: AlertTriangle, status: "idle", tasks: 289, color: "#8b5cf6" },
  { name: "Report Generator", icon: FileText, status: "active", tasks: 74, color: "#10b981" },
  { name: "Notification", icon: Zap, status: "active", tasks: 1203, color: "#f59e0b" },
];

const recentComplaints = [
  { id: "CMP-8841", type: "Digital Arrest", state: "Maharashtra", risk: 96, status: "CRITICAL", time: "2m ago" },
  { id: "CMP-8840", type: "Voice Cloning", state: "Delhi", risk: 88, status: "HIGH", time: "5m ago" },
  { id: "CMP-8839", type: "Phishing", state: "Karnataka", risk: 73, status: "HIGH", time: "9m ago" },
  { id: "CMP-8838", type: "Investment Scam", state: "Gujarat", risk: 61, status: "MEDIUM", time: "14m ago" },
  { id: "CMP-8837", type: "Fake RBI Call", state: "Tamil Nadu", risk: 84, status: "HIGH", time: "18m ago" },
];

// ─── COUNTER ─────────────────────────────────────────────────────────────────
function AnimatedCount({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = target;
    const duration = 1800;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); } else { setCount(Math.floor(start)); }
    }, 16);
    return () => clearInterval(timer);
  }, [target]);
  return <>{count.toLocaleString()}{suffix}</>;
}

const STATS = [
  { label: "Cases Analyzed Today", value: 4829, suffix: "", icon: Shield, color: "#60a5fa", change: "+12.4%" },
  { label: "Active Fraud Alerts", value: 847, suffix: "", icon: AlertTriangle, color: "#f87171", change: "+3.1%" },
  { label: "Citizens Protected", value: 19700, suffix: "+", icon: Users, color: "#34d399", change: "+8.7%" },
  { label: "Arrests Facilitated", value: 137, suffix: "", icon: CheckCircle2, color: "#a78bfa", change: "+21.3%" },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [liveComplaints, setLiveComplaints] = useState(recentComplaints);

  // Simulate live feed
  useEffect(() => {
    const types = ["OTP Fraud", "Phishing", "Crypto Scam", "Fake CBI", "Digital Arrest"];
    const states = ["UP", "Bihar", "Rajasthan", "West Bengal", "MP"];
    const interval = setInterval(() => {
      const newItem = {
        id: `CMP-${Math.floor(Math.random() * 9000 + 1000)}`,
        type: types[Math.floor(Math.random() * types.length)],
        state: states[Math.floor(Math.random() * states.length)],
        risk: Math.floor(Math.random() * 60 + 40),
        status: ["CRITICAL", "HIGH", "MEDIUM"][Math.floor(Math.random() * 3)],
        time: "just now",
      };
      setLiveComplaints(prev => [newItem, ...prev.slice(0, 4)]);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const riskColor = (r: number) => r >= 80 ? "#f87171" : r >= 60 ? "#fb923c" : "#fbbf24";
  const statusColor: Record<string, string> = { CRITICAL: "#f87171", HIGH: "#fb923c", MEDIUM: "#fbbf24" };

  const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
    if (active && payload && payload.length) return (
      <div style={{ background: "hsl(220,24%,10%)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "10px 14px", fontSize: "0.8rem" }}>
        <p style={{ fontWeight: 700, marginBottom: 6, color: "hsl(215,25%,90%)" }}>{label}</p>
        {payload.map((p) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value}</strong></p>
        ))}
      </div>
    );
    return null;
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <h1 className="page-title" style={{ margin: 0 }}>Intelligence Dashboard</h1>
            <span className="badge badge-green"><span className="status-dot status-online" />LIVE</span>
          </div>
          <p className="page-subtitle">Real-time fraud analytics & multi-agent AI monitoring</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost btn-sm"><Activity size={14} /> Export Report</button>
          <button className="btn-primary btn-sm"><Globe size={14} /> Live View</button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {STATS.map((s, i) => (
          <motion.div key={s.label} className="stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${s.color}18`, border: `1px solid ${s.color}30`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={18} color={s.color} />
              </div>
              <span style={{ fontSize: "0.72rem", color: "#34d399", fontWeight: 700, background: "rgba(16,185,129,0.12)", padding: "2px 8px", borderRadius: 99 }}>{s.change}</span>
            </div>
            <div style={{ fontSize: "1.9rem", fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif", color: s.color, lineHeight: 1 }}>
              <AnimatedCount target={s.value} suffix={s.suffix} />
            </div>
            <div style={{ fontSize: "0.78rem", color: "hsl(215,20%,52%)", marginTop: 4 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Weekly Trend */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 3 }}>Weekly Fraud Trends</h3>
              <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)" }}>Complaints by category · Last 7 days</p>
            </div>
            <span className="badge badge-blue">↑ 18% vs last week</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="scamsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="voiceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: "hsl(215,15%,45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(215,15%,45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="scams" name="Scams" stroke="#3b82f6" fill="url(#scamsGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="voice" name="Voice Fraud" stroke="#a78bfa" fill="url(#voiceGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Scam Type Distribution */}
        <div className="card">
          <div style={{ marginBottom: 20 }}>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 3 }}>Scam Category Breakdown</h3>
            <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)" }}>Top 7 fraud types this week</p>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={scamTypes} layout="vertical" barCategoryGap={6}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "hsl(215,15%,45%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="type" type="category" tick={{ fill: "hsl(215,15%,50%)", fontSize: 10 }} axisLine={false} tickLine={false} width={90} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Complaints" radius={[0, 4, 4, 0]}>
                {scamTypes.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Risk Distribution Pie */}
        <div className="card">
          <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 4 }}>Risk Level Distribution</h3>
          <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)", marginBottom: 16 }}>Active cases by severity</p>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={48} outerRadius={72} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {pieData.map((d) => (
                <div key={d.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: d.color }} />
                    <span style={{ fontSize: "0.82rem", color: "hsl(215,20%,60%)" }}>{d.name}</span>
                  </div>
                  <span style={{ fontSize: "0.88rem", fontWeight: 700, color: d.color }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 24h Activity */}
        <div className="card">
          <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 4 }}>24-Hour Alert Activity</h3>
          <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)", marginBottom: 16 }}>Hourly alert volume · Today</p>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={hourlyActivity}>
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="hour" tick={{ fill: "hsl(215,15%,40%)", fontSize: 9 }} interval={3} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "hsl(215,15%,40%)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="alerts" name="Alerts" stroke="#10b981" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Agents + Live Feed Row */}
      <div className="grid-2">
        {/* AI Agents Status */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 3 }}>Multi-Agent AI Status</h3>
              <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)" }}>10 specialized agents — LangGraph orchestration</p>
            </div>
            <span className="badge badge-green">8/10 Active</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {AGENTS.map((agent) => (
              <div key={agent.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", borderRadius: 8, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 7, background: `${agent.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <agent.icon size={13} color={agent.color} />
                  </div>
                  <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>{agent.name}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: "0.72rem", color: "hsl(215,15%,45%)" }}>{agent.tasks.toLocaleString()} tasks</span>
                  <span className={`status-dot ${agent.status === "active" ? "status-online" : "status-offline"}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Complaints Feed */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
            <div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 3 }}>Live Complaint Feed</h3>
              <p style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)" }}>Auto-refreshing · NCRP integration</p>
            </div>
            <span className="badge badge-red"><span className="status-dot status-online" style={{ marginRight: 4 }} />Live</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {liveComplaints.map((c, i) => (
              <motion.div key={c.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderRadius: 8, background: "rgba(255,255,255,0.02)", border: `1px solid ${statusColor[c.status]}22` }}>
                <div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 3 }}>
                    <span style={{ fontSize: "0.7rem", fontFamily: "'JetBrains Mono',monospace", color: "hsl(215,15%,50%)" }}>{c.id}</span>
                    <span style={{ fontSize: "0.7rem", background: `${statusColor[c.status]}22`, color: statusColor[c.status], padding: "1px 6px", borderRadius: 4, fontWeight: 700 }}>{c.status}</span>
                  </div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 600 }}>{c.type}</div>
                  <div style={{ fontSize: "0.72rem", color: "hsl(215,15%,45%)", marginTop: 1 }}>{c.state} · {c.time}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "1.1rem", fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif", color: riskColor(c.risk) }}>{c.risk}</div>
                  <div style={{ fontSize: "0.65rem", color: "hsl(215,15%,45%)" }}>Risk Score</div>
                  <div className="progress-bar" style={{ width: 60, marginTop: 4, height: 4 }}>
                    <div className="progress-fill" style={{ width: `${c.risk}%`, background: riskColor(c.risk) }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <button className="btn-ghost btn-sm w-full" style={{ marginTop: 12, justifyContent: "center" }}>View All Complaints →</button>
        </div>
      </div>
    </div>
  );
}
