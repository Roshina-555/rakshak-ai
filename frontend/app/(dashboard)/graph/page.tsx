"use client";
import { useEffect, useRef, useState } from "react";
import { Network, Search, Filter, Download, ZoomIn, ZoomOut, RotateCcw, Info } from "lucide-react";

// ─── GRAPH DATA ──────────────────────────────────────────────────────────────
const GRAPH_DATA = {
  nodes: [
    { id: "suspect_1", label: "Rajan K.", type: "suspect", risk: 95 },
    { id: "suspect_2", label: "Priya M.", type: "suspect", risk: 88 },
    { id: "suspect_3", label: "FraudCo Ltd", type: "suspect", risk: 97 },
    { id: "phone_1",   label: "+91-9876541230", type: "phone", risk: 92 },
    { id: "phone_2",   label: "+91-8765432109", type: "phone", risk: 78 },
    { id: "phone_3",   label: "+91-7654321098", type: "phone", risk: 85 },
    { id: "email_1",   label: "cbi.officer@gmail.com", type: "email", risk: 90 },
    { id: "email_2",   label: "rbi.notice@yahoo.in", type: "email", risk: 88 },
    { id: "upi_1",     label: "fraud123@upi", type: "upi", risk: 96 },
    { id: "upi_2",     label: "secure.rbi@paytm", type: "upi", risk: 94 },
    { id: "bank_1",    label: "HDFC •••4821", type: "bank", risk: 70 },
    { id: "bank_2",    label: "SBI •••9034", type: "bank", risk: 65 },
    { id: "ip_1",      label: "103.24.77.12", type: "ip", risk: 88 },
    { id: "ip_2",      label: "45.147.22.91", type: "ip", risk: 76 },
    { id: "loc_1",     label: "Mumbai, MH", type: "location", risk: 60 },
    { id: "loc_2",     label: "Jamtara, JH", type: "location", risk: 85 },
    { id: "citizen_1", label: "Victim A", type: "citizen", risk: 10 },
    { id: "citizen_2", label: "Victim B", type: "citizen", risk: 10 },
    { id: "citizen_3", label: "Victim C", type: "citizen", risk: 10 },
    { id: "case_1",    label: "CMP-8801", type: "case", risk: 95 },
    { id: "case_2",    label: "CMP-8802", type: "case", risk: 88 },
  ],
  edges: [
    { from: "suspect_1", to: "phone_1", label: "USED" },
    { from: "suspect_1", to: "phone_2", label: "USED" },
    { from: "suspect_1", to: "email_1", label: "USED" },
    { from: "suspect_1", to: "upi_1",   label: "OWNS" },
    { from: "suspect_2", to: "phone_3", label: "USED" },
    { from: "suspect_2", to: "email_2", label: "USED" },
    { from: "suspect_2", to: "upi_2",   label: "OWNS" },
    { from: "suspect_3", to: "suspect_1", label: "CONTROLS" },
    { from: "suspect_3", to: "suspect_2", label: "CONTROLS" },
    { from: "suspect_3", to: "bank_1",  label: "LINKED_TO" },
    { from: "suspect_3", to: "bank_2",  label: "LINKED_TO" },
    { from: "upi_1",    to: "bank_1",   label: "TRANSFERS_TO" },
    { from: "upi_2",    to: "bank_2",   label: "TRANSFERS_TO" },
    { from: "ip_1",     to: "suspect_1", label: "USED_BY" },
    { from: "ip_2",     to: "suspect_2", label: "USED_BY" },
    { from: "loc_2",    to: "suspect_1", label: "LOCATED_AT" },
    { from: "loc_1",    to: "suspect_2", label: "LOCATED_AT" },
    { from: "phone_1",  to: "citizen_1", label: "CALLED" },
    { from: "phone_2",  to: "citizen_2", label: "CALLED" },
    { from: "phone_3",  to: "citizen_3", label: "CALLED" },
    { from: "citizen_1","to": "case_1",  label: "REPORTED" },
    { from: "citizen_2", to: "case_1",   label: "REPORTED" },
    { from: "citizen_3", to: "case_2",   label: "REPORTED" },
  ],
};

const NODE_CONFIG: Record<string, { color: string; emoji: string; label: string }> = {
  suspect:  { color: "#f87171", emoji: "👤", label: "Suspect" },
  phone:    { color: "#fb923c", emoji: "📞", label: "Phone" },
  email:    { color: "#fbbf24", emoji: "✉", label: "Email" },
  upi:      { color: "#a78bfa", emoji: "💸", label: "UPI" },
  bank:     { color: "#60a5fa", emoji: "🏦", label: "Bank" },
  ip:       { color: "#34d399", emoji: "🌐", label: "IP" },
  location: { color: "#ec4899", emoji: "📍", label: "Location" },
  citizen:  { color: "#6ee7b7", emoji: "👥", label: "Citizen" },
  case:     { color: "#c4b5fd", emoji: "📋", label: "Case" },
};

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function GraphPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number; vx: number; vy: number }>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const posRef = useRef(positions);

  // ─── FORCE SIMULATION ─────────────────────────────────────────────────────
  useEffect(() => {
    const W = 800, H = 550;
    const pos: Record<string, { x: number; y: number; vx: number; vy: number }> = {};
    GRAPH_DATA.nodes.forEach((n, i) => {
      const angle = (i / GRAPH_DATA.nodes.length) * 2 * Math.PI;
      pos[n.id] = { x: W / 2 + Math.cos(angle) * 200, y: H / 2 + Math.sin(angle) * 180, vx: 0, vy: 0 };
    });

    let frame = 0;
    const simulate = () => {
      frame++;
      const damping = 0.85;
      const repulsion = 4000;
      const attraction = 0.03;
      const center = 0.002;

      GRAPH_DATA.nodes.forEach(a => {
        const pa = pos[a.id];
        // Center gravity
        pa.vx += (W / 2 - pa.x) * center;
        pa.vy += (H / 2 - pa.y) * center;
        // Repulsion
        GRAPH_DATA.nodes.forEach(b => {
          if (a.id === b.id) return;
          const pb = pos[b.id];
          const dx = pa.x - pb.x, dy = pa.y - pb.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = repulsion / (dist * dist);
          pa.vx += (dx / dist) * force * 0.01;
          pa.vy += (dy / dist) * force * 0.01;
        });
      });

      GRAPH_DATA.edges.forEach(e => {
        const pa = pos[e.from], pb = pos[e.to];
        if (!pa || !pb) return;
        const dx = pb.x - pa.x, dy = pb.y - pa.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const targetLen = 120;
        const force = (dist - targetLen) * attraction;
        pa.vx += (dx / dist) * force;
        pa.vy += (dy / dist) * force;
        pb.vx -= (dx / dist) * force;
        pb.vy -= (dy / dist) * force;
      });

      GRAPH_DATA.nodes.forEach(n => {
        const p = pos[n.id];
        p.vx *= damping; p.vy *= damping;
        p.x = Math.max(40, Math.min(W - 40, p.x + p.vx));
        p.y = Math.max(40, Math.min(H - 40, p.y + p.vy));
      });

      if (frame < 300) animRef.current = requestAnimationFrame(simulate);
      posRef.current = { ...pos };
      setPositions({ ...pos });
    };
    animRef.current = requestAnimationFrame(simulate);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  // ─── CANVAS DRAW ──────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || Object.keys(positions).length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const activeNodes = filter === "all" ? GRAPH_DATA.nodes : GRAPH_DATA.nodes.filter(n => n.type === filter);
    const activeIds = new Set(activeNodes.map(n => n.id));

    // Draw edges
    GRAPH_DATA.edges.forEach(e => {
      const pa = positions[e.from], pb = positions[e.to];
      if (!pa || !pb) return;
      if (!activeIds.has(e.from) || !activeIds.has(e.to)) return;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.strokeStyle = "rgba(255,255,255,0.1)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      // Arrow
      const angle = Math.atan2(pb.y - pa.y, pb.x - pa.x);
      const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2;
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.moveTo(mx + Math.cos(angle) * 6, my + Math.sin(angle) * 6);
      ctx.lineTo(mx + Math.cos(angle - 2.4) * 5, my + Math.sin(angle - 2.4) * 5);
      ctx.lineTo(mx + Math.cos(angle + 2.4) * 5, my + Math.sin(angle + 2.4) * 5);
      ctx.fill();
    });

    // Draw nodes
    activeNodes.forEach(n => {
      const p = positions[n.id];
      if (!p) return;
      const cfg = NODE_CONFIG[n.type] || NODE_CONFIG.suspect;
      const isSelected = selected === n.id;
      const r = isSelected ? 22 : 18;

      if (isSelected) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = cfg.color + "25";
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = cfg.color + "22";
      ctx.fill();
      ctx.strokeStyle = isSelected ? cfg.color : cfg.color + "80";
      ctx.lineWidth = isSelected ? 2.5 : 1.5;
      ctx.stroke();

      ctx.font = `${r * 0.9}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cfg.emoji, p.x, p.y);

      if (isSelected || zoom > 1.2) {
        const shortLabel = n.label.length > 14 ? n.label.slice(0, 14) + "…" : n.label;
        ctx.font = "bold 9px Inter, sans-serif";
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillText(shortLabel, p.x, p.y + r + 10);
      }
    });
  }, [positions, selected, zoom, filter]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    let found: string | null = null;
    GRAPH_DATA.nodes.forEach(n => {
      const p = positions[n.id];
      if (!p) return;
      const dist = Math.sqrt((p.x - x) ** 2 + (p.y - y) ** 2);
      if (dist < 22) found = n.id;
    });
    setSelected(found);
  };

  const selectedNode = selected ? GRAPH_DATA.nodes.find(n => n.id === selected) : null;
  const connectedEdges = selected ? GRAPH_DATA.edges.filter(e => e.from === selected || e.to === selected) : [];

  return (
    <div className="page-container">
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Network size={18} color="#f59e0b" />
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>Fraud Knowledge Graph</h1>
          <span className="badge badge-orange">MODULE 4 · Neo4j + GNN</span>
        </div>
        <p className="page-subtitle">Interactive fraud network visualization — click nodes to explore connections</p>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "Total Nodes", value: GRAPH_DATA.nodes.length, color: "#60a5fa" },
          { label: "Connections", value: GRAPH_DATA.edges.length, color: "#34d399" },
          { label: "Fraud Rings", value: 2, color: "#f87171" },
          { label: "Suspects", value: 3, color: "#fb923c" },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ padding: "14px 16px" }}>
            <div style={{ fontSize: "1.4rem", fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif", color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.72rem", color: "hsl(215,15%,50%)", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
        {/* Canvas */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {/* Toolbar */}
          <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ position: "relative", flex: 1 }}>
              <Search size={13} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
              <input className="input" placeholder="Search node…" style={{ paddingLeft: 30, height: 32, fontSize: "0.78rem" }} value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="input" style={{ width: 140, height: 32, fontSize: "0.78rem" }} value={filter} onChange={e => setFilter(e.target.value)}>
              <option value="all">All Types</option>
              {Object.entries(NODE_CONFIG).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <button className="btn-ghost btn-sm btn-icon" title="Zoom In" onClick={() => setZoom(z => Math.min(2, z + 0.2))}><ZoomIn size={14} /></button>
            <button className="btn-ghost btn-sm btn-icon" title="Zoom Out" onClick={() => setZoom(z => Math.max(0.5, z - 0.2))}><ZoomOut size={14} /></button>
            <button className="btn-ghost btn-sm btn-icon" title="Reset" onClick={() => { setZoom(1); setSelected(null); }}><RotateCcw size={14} /></button>
            <button className="btn-ghost btn-sm" title="Export"><Download size={14} />Export</button>
          </div>
          <canvas ref={canvasRef} width={800} height={550} onClick={handleCanvasClick} style={{ cursor: "pointer", display: "block", width: "100%", background: "hsl(220,24%,7%)" }} />
          <div style={{ padding: "8px 16px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", gap: 12, flexWrap: "wrap" }}>
            {Object.entries(NODE_CONFIG).map(([k, v]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: "0.7rem", color: "hsl(215,15%,50%)" }}>
                <span>{v.emoji}</span>{v.label}
              </div>
            ))}
          </div>
        </div>

        {/* Side Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {selectedNode ? (
            <div className="card" style={{ border: `1px solid ${NODE_CONFIG[selectedNode.type]?.color}40` }}>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 14 }}>
                {NODE_CONFIG[selectedNode.type]?.emoji} Node Details
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { k: "Label", v: selectedNode.label },
                  { k: "Type", v: NODE_CONFIG[selectedNode.type]?.label },
                  { k: "Risk Score", v: `${selectedNode.risk}/100` },
                  { k: "Connections", v: connectedEdges.length },
                ].map(i => (
                  <div key={i.k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <span style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)" }}>{i.k}</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 600 }}>{i.v}</span>
                  </div>
                ))}
              </div>
              <h4 style={{ fontSize: "0.78rem", fontWeight: 700, color: "hsl(215,15%,50%)", marginTop: 14, marginBottom: 8 }}>CONNECTED TO</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {connectedEdges.map((e, i) => {
                  const otherId = e.from === selected ? e.to : e.from;
                  const other = GRAPH_DATA.nodes.find(n => n.id === otherId);
                  if (!other) return null;
                  return (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "5px 8px", borderRadius: 6, background: "rgba(255,255,255,0.02)" }}>
                      <span style={{ fontSize: "0.72rem" }}>{NODE_CONFIG[other.type]?.emoji} {other.label.slice(0, 16)}</span>
                      <span style={{ fontSize: "0.65rem", background: "rgba(255,255,255,0.07)", borderRadius: 4, padding: "1px 5px", color: "hsl(215,15%,55%)" }}>{e.label}</span>
                    </div>
                  );
                })}
              </div>
              <button className="btn-ghost btn-sm w-full" style={{ marginTop: 12, justifyContent: "center", fontSize: "0.75rem" }}>
                <Info size={12} /> View Full Profile
              </button>
            </div>
          ) : (
            <div className="card" style={{ textAlign: "center", padding: "32px 16px" }}>
              <Network size={32} color="hsl(215,15%,30%)" style={{ margin: "0 auto 10px" }} />
              <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "hsl(215,20%,50%)" }}>Click any node</p>
              <p style={{ fontSize: "0.72rem", color: "hsl(215,15%,38%)", marginTop: 4 }}>to explore its connections</p>
            </div>
          )}

          {/* Fraud rings */}
          <div className="card" style={{ border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.03)" }}>
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, color: "#f87171", marginBottom: 12 }}>🔍 Detected Fraud Rings</h3>
            {[
              { name: "Ring Alpha", members: 3, victims: 2, amount: "₹12.4L" },
              { name: "Ring Beta", members: 2, victims: 1, amount: "₹5.8L" },
            ].map(r => (
              <div key={r.name} style={{ padding: "10px", borderRadius: 8, background: "rgba(239,68,68,0.07)", border: "1px solid rgba(239,68,68,0.15)", marginBottom: 8 }}>
                <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "#f87171", marginBottom: 4 }}>{r.name}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
                  <div style={{ fontSize: "0.68rem", color: "hsl(215,15%,50%)" }}>Members<br /><strong style={{ color: "#f87171" }}>{r.members}</strong></div>
                  <div style={{ fontSize: "0.68rem", color: "hsl(215,15%,50%)" }}>Victims<br /><strong style={{ color: "#f87171" }}>{r.victims}</strong></div>
                  <div style={{ fontSize: "0.68rem", color: "hsl(215,15%,50%)" }}>Amount<br /><strong style={{ color: "#f87171" }}>{r.amount}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
