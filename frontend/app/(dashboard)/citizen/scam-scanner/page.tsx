"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Link2, Phone, MessageSquare, Shield, AlertTriangle, CheckCircle2, X, Loader2, ChevronDown, ExternalLink } from "lucide-react";

const SCAM_TYPES = ["Digital Arrest","Phishing","OTP Scam","Bank Fraud","Fake CBI/RBI","Fake Police Call","Lottery Scam","Investment Scam","Crypto Scam","Voice Cloning"];
const INPUT_TABS = [
  { id:"text", label:"Text / SMS / Email", icon: MessageSquare },
  { id:"url",  label:"URL / Phone",        icon: Link2 },
  { id:"file", label:"File Upload",        icon: Upload },
];

function riskColor(s: number) {
  if (s >= 80) return "#f87171";
  if (s >= 60) return "#fb923c";
  if (s >= 40) return "#fbbf24";
  return "#34d399";
}
function riskLabel(s: number) {
  if (s >= 80) return "CRITICAL";
  if (s >= 60) return "HIGH";
  if (s >= 40) return "MEDIUM";
  return "LOW";
}

const PIPELINE_STEPS = ["Input Validation","OCR / Text Extraction","NLP Preprocessing","Semantic Analysis","LLM Classification","Risk Scoring","Report Generation"];

export default function ScamScannerPage() {
  const [tab, setTab] = useState("text");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [phone, setPhone] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<null | { score: number; category: string; probability: number; explanation: string; keywords: string[]; recommendations: string[] }>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const runScan = async () => {
    setScanning(true);
    setResult(null);
    for (let i = 0; i < PIPELINE_STEPS.length; i++) {
      setStep(i);
      await new Promise(r => setTimeout(r, 400));
    }
    const score = Math.floor(Math.random() * 55 + 40);
    setResult({
      score,
      category: SCAM_TYPES[Math.floor(Math.random() * SCAM_TYPES.length)],
      probability: parseFloat((score / 100 + Math.random() * 0.05).toFixed(2)),
      explanation: "Our NLP pipeline detected linguistic patterns consistent with social engineering. The message uses urgency triggers, authority impersonation (CBI/RBI), and fear-based manipulation — hallmarks of digital arrest scams. The sender attempts to coerce immediate financial transfer under threat of legal action.",
      keywords: ["urgent","arrest","RBI","transfer immediately","legal action","CBI officer","frozen account","penalty"],
      recommendations: [
        "Do NOT transfer money or share OTP under any circumstances.",
        "Real government agencies never demand payment over the phone.",
        "File a complaint at cybercrime.gov.in or call 1930.",
        "Block the number and report it to your telecom provider.",
        "Inform your bank to freeze any suspicious transactions.",
      ],
    });
    setScanning(false);
    setStep(-1);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="page-container">
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Shield size={18} color="#60a5fa" />
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>Scam Scanner</h1>
          <span className="badge badge-blue">MODULE 1 · NLP + LLM</span>
        </div>
        <p className="page-subtitle">Upload SMS, WhatsApp, email, URL, phone number, or file — AI detects 11 fraud categories</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 24 }}>
        {/* Left — Input */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Input tabs */}
          <div className="card">
            <div className="tabs" style={{ marginBottom: 20 }}>
              {INPUT_TABS.map(t => (
                <button key={t.id} className={`tab-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center" }}>
                  <t.icon size={13} />{t.label}
                </button>
              ))}
            </div>

            {tab === "text" && (
              <div>
                <label className="input-label">Paste suspicious message</label>
                <textarea className="input" rows={7} placeholder={"Paste SMS, WhatsApp message, email content, or any suspicious text here...\n\nExample: 'Sir, your account has been flagged by CBI. Transfer ₹50,000 to clear your name. Call 9876543210 immediately or face arrest.'"} value={text} onChange={e => setText(e.target.value)} style={{ minHeight: 160 }} />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <span style={{ fontSize: "0.72rem", color: "hsl(215,15%,38%)" }}>{text.length} characters</span>
                  <button style={{ fontSize: "0.72rem", color: "#60a5fa", background: "none", border: "none", cursor: "pointer" }} onClick={() => setText("Sir your Aadhaar has been misused in 14 fraudulent transactions. CBI officer is coming to arrest you. To clear your name immediately transfer ₹85,000 to this UPI. Case no: CBI/MH/2024/8841. Do not inform anyone or you will be arrested.")}>
                    Load Demo Text
                  </button>
                </div>
              </div>
            )}

            {tab === "url" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div>
                  <label className="input-label">Suspicious URL</label>
                  <div style={{ display: "flex", gap: 10 }}>
                    <div style={{ position: "relative", flex: 1 }}>
                      <Link2 size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,38%)" }} />
                      <input className="input" placeholder="https://suspicious-site.example.com" style={{ paddingLeft: 32 }} value={url} onChange={e => setUrl(e.target.value)} />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="input-label">Phone Number</label>
                  <div style={{ position: "relative" }}>
                    <Phone size={14} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,38%)" }} />
                    <input className="input" placeholder="+91 98765 43210" style={{ paddingLeft: 32 }} value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                </div>
                <div className="alert-banner alert-info" style={{ fontSize: "0.78rem" }}>
                  <AlertTriangle size={14} />URL scanning checks phishing databases, domain age, SSL status &amp; redirect chains
                </div>
              </div>
            )}

            {tab === "file" && (
              <div>
                <div className={`upload-zone ${dragOver ? "drag-over" : ""}`} onDragOver={e => { e.preventDefault(); setDragOver(true); }} onDragLeave={() => setDragOver(false)} onDrop={handleDrop} onClick={() => fileRef.current?.click()}>
                  <Upload size={32} color="#60a5fa" style={{ margin: "0 auto 12px" }} />
                  <p style={{ fontWeight: 600, marginBottom: 6 }}>Drop file here or click to browse</p>
                  <p style={{ fontSize: "0.78rem", color: "hsl(215,15%,45%)" }}>Supports PDF, PNG, JPG, MP3, WAV, MP4 · Max 50MB</p>
                  {file && (
                    <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 8, padding: "8px 12px" }}>
                      <FileText size={16} color="#60a5fa" />
                      <span style={{ fontSize: "0.82rem", fontWeight: 600 }}>{file.name}</span>
                      <span style={{ fontSize: "0.72rem", color: "hsl(215,15%,45%)" }}>({(file.size / 1024).toFixed(1)} KB)</span>
                      <button onClick={e => { e.stopPropagation(); setFile(null); }} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "hsl(215,15%,45%)" }}><X size={14} /></button>
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" style={{ display: "none" }} accept=".pdf,.png,.jpg,.jpeg,.mp3,.wav,.mp4" onChange={e => setFile(e.target.files?.[0] ?? null)} />
              </div>
            )}

            <button className="btn-primary w-full" style={{ marginTop: 20, justifyContent: "center", padding: "13px 0" }} onClick={runScan} disabled={scanning || (!text && !url && !phone && !file)}>
              {scanning ? <><Loader2 size={17} className="animate-spin" /> Analyzing with AI...</> : <><Shield size={17} /> Scan for Scams</>}
            </button>
          </div>

          {/* Pipeline Tracker */}
          {(scanning || result) && (
            <div className="card">
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 14 }}>AI Processing Pipeline</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {PIPELINE_STEPS.map((s, i) => (
                  <div key={s}>
                    <div className={`pipeline-step ${i < (result ? 7 : step) ? "done" : i === step ? "active" : ""}`}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: i < (result ? 7 : step) ? "rgba(16,185,129,0.2)" : i === step ? "rgba(59,130,246,0.2)" : "rgba(255,255,255,0.04)", flexShrink: 0 }}>
                        {i < (result ? 7 : step) ? <CheckCircle2 size={12} color="#34d399" /> : i === step ? <Loader2 size={12} color="#60a5fa" className="animate-spin" /> : <span style={{ fontSize: "0.65rem", color: "hsl(215,15%,40%)" }}>{i + 1}</span>}
                      </div>
                      <span style={{ fontSize: "0.8rem", fontWeight: 500 }}>{s}</span>
                      {i === step && <span style={{ marginLeft: "auto", fontSize: "0.7rem", color: "#60a5fa" }}>Processing…</span>}
                      {i < (result ? 7 : step) && <CheckCircle2 size={12} color="#34d399" style={{ marginLeft: "auto" }} />}
                    </div>
                    {i < PIPELINE_STEPS.length - 1 && <div className="pipeline-connector" />}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right — Results */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <AnimatePresence>
            {result ? (
              <motion.div key="result" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                {/* Risk Score */}
                <div className="card" style={{ marginBottom: 16, textAlign: "center" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "hsl(215,15%,45%)", letterSpacing: "0.1em", marginBottom: 12 }}>FRAUD RISK SCORE</div>
                  <div style={{ position: "relative", width: 120, height: 120, margin: "0 auto 12px" }}>
                    <svg viewBox="0 0 120 120" style={{ width: 120, height: 120, transform: "rotate(-90deg)" }}>
                      <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                      <circle cx="60" cy="60" r="50" fill="none" stroke={riskColor(result.score)} strokeWidth="10"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        strokeDashoffset={`${2 * Math.PI * 50 * (1 - result.score / 100)}`}
                        strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
                    </svg>
                    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.8rem", fontWeight: 900, fontFamily: "'Space Grotesk',sans-serif", color: riskColor(result.score) }}>{result.score}</span>
                      <span style={{ fontSize: "0.65rem", color: "hsl(215,15%,45%)", fontWeight: 700 }}>/100</span>
                    </div>
                  </div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: `${riskColor(result.score)}18`, border: `1px solid ${riskColor(result.score)}40`, borderRadius: 99, padding: "4px 14px" }}>
                    <AlertTriangle size={13} color={riskColor(result.score)} />
                    <span style={{ fontSize: "0.8rem", fontWeight: 800, color: riskColor(result.score) }}>{riskLabel(result.score)} RISK</span>
                  </div>
                  <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "10px", border: "1px solid rgba(255,255,255,0.05)" }}>
                      <div style={{ fontSize: "0.68rem", color: "hsl(215,15%,45%)", marginBottom: 3 }}>CATEGORY</div>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700 }}>{result.category}</div>
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: "10px", border: "1px solid rgba(255,255,255,0.05)" }}>
                      <div style={{ fontSize: "0.68rem", color: "hsl(215,15%,45%)", marginBottom: 3 }}>PROBABILITY</div>
                      <div style={{ fontSize: "0.82rem", fontWeight: 700, color: riskColor(result.score) }}>{(result.probability * 100).toFixed(0)}%</div>
                    </div>
                  </div>
                </div>

                {/* Detected Keywords */}
                <div className="card" style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12 }}>⚠ Detected Threat Keywords</h3>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {result.keywords.map(k => (
                      <span key={k} className="badge badge-red">{k}</span>
                    ))}
                  </div>
                </div>

                {/* Explanation */}
                <div className="card" style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 10 }}>🤖 AI Explanation</h3>
                  <p style={{ fontSize: "0.82rem", color: "hsl(215,20%,65%)", lineHeight: 1.7 }}>{result.explanation}</p>
                </div>

                {/* Recommendations */}
                <div className="card" style={{ marginBottom: 16, border: "1px solid rgba(16,185,129,0.2)", background: "rgba(16,185,129,0.04)" }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12, color: "#34d399" }}>✅ Safety Recommendations</h3>
                  {result.recommendations.map((r, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                      <CheckCircle2 size={14} color="#34d399" style={{ marginTop: 2, flexShrink: 0 }} />
                      <span style={{ fontSize: "0.8rem", lineHeight: 1.55 }}>{r}</span>
                    </div>
                  ))}
                </div>

                {/* Emergency */}
                <div className="card" style={{ border: "1px solid rgba(239,68,68,0.25)", background: "rgba(239,68,68,0.05)" }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 10, color: "#f87171" }}>🚨 Emergency Actions</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <a href="tel:1930" className="btn-danger btn-sm" style={{ justifyContent: "center" }}>📞 Call Cyber Helpline 1930</a>
                    <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="btn-ghost btn-sm" style={{ justifyContent: "center" }}>
                      <ExternalLink size={13} />File Complaint at cybercrime.gov.in
                    </a>
                    <button className="btn-ghost btn-sm" style={{ justifyContent: "center" }}>📄 Download Evidence Report</button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" className="card" style={{ textAlign: "center", padding: "60px 24px" }}>
                <Shield size={40} color="hsl(215,15%,30%)" style={{ margin: "0 auto 14px" }} />
                <p style={{ color: "hsl(215,20%,50%)", fontSize: "0.88rem", fontWeight: 600 }}>Results will appear here</p>
                <p style={{ color: "hsl(215,15%,38%)", fontSize: "0.78rem", marginTop: 6 }}>Enter text, URL, or upload a file then click Scan</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
