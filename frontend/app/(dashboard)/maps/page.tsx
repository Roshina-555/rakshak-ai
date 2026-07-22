"use client";
import { useEffect, useRef, useState } from "react";
import { Map, Filter, Layers, Navigation, TrendingUp } from "lucide-react";

const HOTSPOTS = [
  { id: 1, name: "Mumbai",      lat: 19.076,  lng: 72.877,  count: 1842, type: "Digital Arrest", risk: 95, state: "Maharashtra" },
  { id: 2, name: "Jamtara",     lat: 23.967,  lng: 86.616,  count: 3241, type: "Phishing",        risk: 99, state: "Jharkhand" },
  { id: 3, name: "Delhi",       lat: 28.613,  lng: 77.209,  count: 1567, type: "Voice Cloning",   risk: 88, state: "Delhi" },
  { id: 4, name: "Bengaluru",   lat: 12.971,  lng: 77.594,  count: 987,  type: "Investment Scam", risk: 76, state: "Karnataka" },
  { id: 5, name: "Hyderabad",   lat: 17.385,  lng: 78.486,  count: 743,  type: "OTP Fraud",       risk: 72, state: "Telangana" },
  { id: 6, name: "Mewat",       lat: 28.068,  lng: 77.003,  count: 2104, type: "Phishing",        risk: 97, state: "Haryana" },
  { id: 7, name: "Ahmedabad",   lat: 23.022,  lng: 72.572,  count: 612,  type: "Crypto Scam",     risk: 68, state: "Gujarat" },
  { id: 8, name: "Kolkata",     lat: 22.572,  lng: 88.363,  count: 534,  type: "Bank Fraud",      risk: 65, state: "West Bengal" },
  { id: 9, name: "Chennai",     lat: 13.082,  lng: 80.27,   count: 418,  type: "Lottery Scam",    risk: 60, state: "Tamil Nadu" },
  { id: 10, name: "Patna",      lat: 25.594,  lng: 85.137,  count: 891,  type: "Digital Arrest",  risk: 82, state: "Bihar" },
  { id: 11, name: "Lucknow",    lat: 26.846,  lng: 80.946,  count: 723,  type: "OTP Fraud",       risk: 75, state: "UP" },
  { id: 12, name: "Jaipur",     lat: 26.912,  lng: 75.787,  count: 398,  type: "Investment Scam", risk: 58, state: "Rajasthan" },
];

const CYBER_CELLS = [
  { name: "Mumbai Cyber Crime", lat: 19.07, lng: 72.86, phone: "022-26300205" },
  { name: "Delhi Cyber Cell", lat: 28.60, lng: 77.21, phone: "011-23490235" },
  { name: "Bengaluru CEN", lat: 12.97, lng: 77.58, phone: "080-22208444" },
];

function riskColor(risk: number) {
  if (risk >= 85) return "#f87171";
  if (risk >= 70) return "#fb923c";
  if (risk >= 55) return "#fbbf24";
  return "#34d399";
}

function riskBg(risk: number) {
  if (risk >= 85) return "rgba(239,68,68,0.2)";
  if (risk >= 70) return "rgba(251,146,60,0.2)";
  if (risk >= 55) return "rgba(251,191,36,0.2)";
  return "rgba(52,211,153,0.2)";
}

// India bounding box approximation mapped to canvas
function toCanvas(lat: number, lng: number, W: number, H: number) {
  const minLat = 8, maxLat = 36, minLng = 68, maxLng = 98;
  const x = ((lng - minLng) / (maxLng - minLng)) * W;
  const y = ((maxLat - lat) / (maxLat - minLat)) * H;
  return { x, y };
}

// Simple India outline polygon (approximation)
const INDIA_OUTLINE = [
  [68,37],[69,22],[70,22],[70,20],[72,21],[73,16],[74,15],[77,8],[80,9],[80,13],
  [80,16],[82,20],[85,22],[87,22],[88,27],[89,26],[92,24],[92,26],[96,28],[97,28],
  [98,27],[95,23],[93,22],[91,22],[90,27],[88,28],[85,28],[84,27],[83,23],[82,21],
  [81,22],[80,24],[77,28],[78,30],[76,32],[74,34],[73,35],[72,36],[70,36],[68,37],
].map(([lng, lat]) => ({ lat, lng }));

export default function MapsPage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selected, setSelected] = useState<typeof HOTSPOTS[0] | null>(null);
  const [filterType, setFilterType] = useState("all");
  const [showCells, setShowCells] = useState(true);
  const [timeSlider, setTimeSlider] = useState(12);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = "hsl(220,27%,6%)";
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = "rgba(255,255,255,0.03)";
    ctx.lineWidth = 1;
    for (let x = 0; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (let y = 0; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }

    // India outline
    ctx.beginPath();
    INDIA_OUTLINE.forEach((p, i) => {
      const { x, y } = toCanvas(p.lat, p.lng, W, H);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = "rgba(59,130,246,0.04)";
    ctx.fill();
    ctx.strokeStyle = "rgba(59,130,246,0.2)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const filtered = filterType === "all" ? HOTSPOTS : HOTSPOTS.filter(h => h.type === filterType);
    const maxCount = Math.max(...filtered.map(h => h.count));

    // Heatmap glow
    filtered.forEach(h => {
      const pos = toCanvas(h.lat, h.lng, W, H);
      const r = 50 * (h.count / maxCount) + 20;
      const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r);
      grad.addColorStop(0, riskBg(h.risk).replace("0.2", "0.25"));
      grad.addColorStop(1, "transparent");
      ctx.beginPath(); ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = grad; ctx.fill();
    });

    // Hotspot circles
    filtered.forEach(h => {
      const pos = toCanvas(h.lat, h.lng, W, H);
      const isSelected = selected?.id === h.id;
      const r = Math.max(8, 14 * (h.count / maxCount) + 6);

      if (isSelected) {
        ctx.beginPath(); ctx.arc(pos.x, pos.y, r + 10, 0, Math.PI * 2);
        ctx.fillStyle = riskColor(h.risk) + "30"; ctx.fill();
      }

      ctx.beginPath(); ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = riskColor(h.risk) + "33"; ctx.fill();
      ctx.strokeStyle = riskColor(h.risk); ctx.lineWidth = isSelected ? 2.5 : 1.5; ctx.stroke();

      ctx.font = "bold 10px 'Inter',sans-serif";
      ctx.fillStyle = riskColor(h.risk);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(h.count > 999 ? `${(h.count/1000).toFixed(1)}k` : String(h.count), pos.x, pos.y);

      ctx.font = "bold 9px 'Inter',sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fillText(h.name, pos.x, pos.y + r + 10);
    });

    // Cyber cells
    if (showCells) {
      CYBER_CELLS.forEach(c => {
        const pos = toCanvas(c.lat, c.lng, W, H);
        ctx.beginPath(); ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(59,130,246,0.25)"; ctx.fill();
        ctx.strokeStyle = "#60a5fa"; ctx.lineWidth = 2; ctx.stroke();
        ctx.font = "10px serif"; ctx.fillStyle = "#60a5fa";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("🛡", pos.x, pos.y);
      });
    }
  }, [selected, filterType, showCells, timeSlider]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width, scaleY = canvas.height / rect.height;
    const mx = (e.clientX - rect.left) * scaleX, my = (e.clientY - rect.top) * scaleY;
    let found: typeof HOTSPOTS[0] | null = null;
    HOTSPOTS.forEach(h => {
      const pos = toCanvas(h.lat, h.lng, canvas.width, canvas.height);
      if (Math.sqrt((pos.x - mx) ** 2 + (pos.y - my) ** 2) < 24) found = h;
    });
    setSelected(found);
  };

  const filtered = filterType === "all" ? HOTSPOTS : HOTSPOTS.filter(h => h.type === filterType);
  const types = Array.from(new Set(HOTSPOTS.map(h => h.type)));

  return (
    <div className="page-container">
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(251,146,60,0.15)", border: "1px solid rgba(251,146,60,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Map size={18} color="#fb923c" />
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>Geo Intelligence Map</h1>
          <span className="badge badge-orange">MODULE 5 · GeoPandas</span>
        </div>
        <p className="page-subtitle">Live fraud hotspots, scam cluster heatmaps &amp; cyber cell locator across India</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: "Active Hotspots", value: filtered.length, color: "#f87171" },
          { label: "Total Complaints", value: filtered.reduce((a, h) => a + h.count, 0).toLocaleString(), color: "#fb923c" },
          { label: "States Affected", value: new Set(filtered.map(h => h.state)).size, color: "#fbbf24" },
          { label: "Cyber Cells", value: CYBER_CELLS.length, color: "#60a5fa" },
        ].map(s => (
          <div key={s.label} className="stat-card" style={{ padding: "14px 16px" }}>
            <div style={{ fontSize: "1.4rem", fontWeight: 800, fontFamily: "'Space Grotesk',sans-serif", color: s.color }}>{s.value}</div>
            <div style={{ fontSize: "0.72rem", color: "hsl(215,15%,50%)", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
        {/* Map */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          {/* Toolbar */}
          <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <Filter size={14} color="hsl(215,15%,45%)" />
            <select className="input" style={{ width: 160, height: 32, fontSize: "0.78rem" }} value={filterType} onChange={e => setFilterType(e.target.value)}>
              <option value="all">All Scam Types</option>
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.78rem", color: "hsl(215,15%,50%)", cursor: "pointer" }}>
              <input type="checkbox" checked={showCells} onChange={e => setShowCells(e.target.checked)} style={{ accentColor: "#3b82f6" }} />
              Show Cyber Cells
            </label>
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
              <Layers size={13} color="hsl(215,15%,45%)" />
              <input type="range" min={1} max={12} value={timeSlider} onChange={e => setTimeSlider(Number(e.target.value))} style={{ width: 100, accentColor: "#3b82f6" }} />
              <span style={{ fontSize: "0.72rem", color: "hsl(215,15%,50%)" }}>Month {timeSlider}</span>
            </div>
          </div>
          <canvas ref={canvasRef} width={820} height={520} style={{ width: "100%", cursor: "crosshair", display: "block" }} onClick={handleCanvasClick} />
          {/* Legend */}
          <div style={{ padding: "8px 16px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[["#f87171","Critical 85+"],["#fb923c","High 70-84"],["#fbbf24","Medium 55-69"],["#34d399","Low <55"],["#60a5fa","Cyber Cell 🛡"]].map(([c,l]) => (
              <div key={l} style={{ display: "flex", gap: 5, alignItems: "center", fontSize: "0.7rem", color: "hsl(215,15%,55%)" }}>
                <div style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />{l}
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {selected ? (
            <div className="card" style={{ border: `1px solid ${riskColor(selected.risk)}40` }}>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 14 }}>
                📍 {selected.name}
              </h3>
              {[
                { k: "State", v: selected.state },
                { k: "Scam Type", v: selected.type },
                { k: "Complaints", v: selected.count.toLocaleString() },
                { k: "Risk Score", v: `${selected.risk}/100` },
                { k: "Coordinates", v: `${selected.lat.toFixed(2)}, ${selected.lng.toFixed(2)}` },
              ].map(i => (
                <div key={i.k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <span style={{ fontSize: "0.73rem", color: "hsl(215,15%,45%)" }}>{i.k}</span>
                  <span style={{ fontSize: "0.78rem", fontWeight: 600, color: i.k === "Risk Score" ? riskColor(selected.risk) : "inherit" }}>{i.v}</span>
                </div>
              ))}
              <div style={{ marginTop: 12 }}>
                <div className="progress-bar"><div className="progress-fill" style={{ width: `${selected.risk}%`, background: riskColor(selected.risk) }} /></div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button className="btn-ghost btn-sm" style={{ flex: 1, justifyContent: "center", fontSize: "0.72rem" }}><Navigation size={11} />Nearest Cell</button>
                <button className="btn-primary btn-sm" style={{ flex: 1, justifyContent: "center", fontSize: "0.72rem" }}>View Cases</button>
              </div>
            </div>
          ) : (
            <div className="card" style={{ textAlign: "center", padding: "32px 16px" }}>
              <Map size={32} color="hsl(215,15%,30%)" style={{ margin: "0 auto 10px" }} />
              <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "hsl(215,20%,50%)" }}>Click a hotspot</p>
              <p style={{ fontSize: "0.72rem", color: "hsl(215,15%,38%)", marginTop: 4 }}>to view district details</p>
            </div>
          )}

          {/* Top Hotspots */}
          <div className="card">
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <TrendingUp size={14} color="#fb923c" />
              <h3 style={{ fontSize: "0.85rem", fontWeight: 700 }}>Top Hotspots</h3>
            </div>
            {[...filtered].sort((a, b) => b.count - a.count).slice(0, 6).map((h, i) => (
              <div key={h.id} onClick={() => setSelected(h)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 6px", borderRadius: 6, cursor: "pointer", marginBottom: 4, background: selected?.id === h.id ? "rgba(255,255,255,0.04)" : "transparent" }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "hsl(215,15%,40%)", width: 14 }}>#{i + 1}</span>
                  <div>
                    <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{h.name}</div>
                    <div style={{ fontSize: "0.68rem", color: "hsl(215,15%,45%)" }}>{h.state}</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.82rem", fontWeight: 800, color: riskColor(h.risk) }}>{h.count.toLocaleString()}</div>
                  <div style={{ fontSize: "0.65rem", color: "hsl(215,15%,45%)" }}>cases</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
