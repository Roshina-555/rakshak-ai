"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Upload, Play, Pause, CheckCircle2, AlertTriangle, Loader2, X } from "lucide-react";

const PIPELINE = ["Audio Decoding","Noise Filtering","Speech-to-Text (Whisper)","Deepfake Detection","Emotion Analysis","Keyword Extraction","Risk Assessment"];

const EMOTIONS = [
  { label: "Fear Induction", value: 87, color: "#f87171" },
  { label: "Authority Claim", value: 92, color: "#fb923c" },
  { label: "Urgency / Pressure", value: 78, color: "#fbbf24" },
  { label: "Impersonation", value: 84, color: "#a78bfa" },
  { label: "Natural Speech", value: 12, color: "#34d399" },
];

const THREAT_KEYWORDS = ["arrest","CBI","RBI","transfer","penalty","account frozen","court order","immediately","police","Aadhaar misuse"];

const WAVEFORM_HEIGHTS = [20,35,60,45,80,55,30,70,50,40,65,48,82,35,58,72,42,90,38,55,68,30,75,50,42,85,35,60];

function Waveform({ playing }: { playing: boolean }) {
  return (
    <div className="waveform" style={{ height: 60, justifyContent: "center" }}>
      {WAVEFORM_HEIGHTS.map((h, i) => (
        <div key={i} className="waveform-bar" style={{
          height: h,
          animationDuration: `${0.5 + (i % 5) * 0.1}s`,
          animationPlayState: playing ? "running" : "paused",
          opacity: playing ? 1 : 0.35,
        }} />
      ))}
    </div>
  );
}

export default function VoiceScannerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<null | { deepfake: number; aiGenerated: boolean; impersonation: string; transcript: string }>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const runScan = async () => {
    if (!file) return;
    setScanning(true);
    setResult(null);
    for (let i = 0; i < PIPELINE.length; i++) {
      setStep(i);
      await new Promise(r => setTimeout(r, 420));
    }
    setResult({
      deepfake: 91,
      aiGenerated: true,
      impersonation: "RBI / Reserve Bank of India Official",
      transcript: "Namaste, main Reserve Bank of India se Officer Sharma bol raha hoon. Aapka bank account suspicious activity ke karan freeze kar diya gaya hai. Isko unlock karne ke liye aapko abhi 50,000 rupaye transfer karne honge is UPI ID par. Agar aapne 2 ghante mein transfer nahi kiya toh aap par legal action liya jayega aur aapko arrest kiya ja sakta hai. Yeh bahut urgent hai.",
    });
    setScanning(false);
    setStep(-1);
  };

  const done = result ? PIPELINE.length : step;

  return (
    <div className="page-container">
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(167,139,250,0.15)", border: "1px solid rgba(167,139,250,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Mic size={18} color="#a78bfa" />
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>Voice Intelligence</h1>
          <span className="badge badge-purple">MODULE 2 · Whisper AI</span>
        </div>
        <p className="page-subtitle">Detect deepfake voices, AI-generated speech, government impersonation &amp; fear manipulation</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: 24 }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Upload */}
          <div className="card">
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 }}>Upload Audio Recording</h3>
            {!file ? (
              <div className={`upload-zone ${dragOver ? "drag-over" : ""}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files[0]) setFile(e.dataTransfer.files[0]); }}
                onClick={() => fileRef.current?.click()}>
                <Mic size={36} color="#a78bfa" style={{ margin: "0 auto 12px" }} />
                <p style={{ fontWeight: 600, marginBottom: 6 }}>Drop audio file here</p>
                <p style={{ fontSize: "0.78rem", color: "hsl(215,15%,45%)" }}>MP3, WAV, M4A, OGG · Call recordings supported · Max 100MB</p>
              </div>
            ) : (
              <div style={{ border: "1px solid rgba(167,139,250,0.3)", borderRadius: 12, padding: 20, background: "rgba(167,139,250,0.05)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(167,139,250,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Mic size={18} color="#a78bfa" />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>{file.name}</div>
                      <div style={{ fontSize: "0.72rem", color: "hsl(215,15%,45%)" }}>{(file.size / 1024).toFixed(1)} KB</div>
                    </div>
                  </div>
                  <button onClick={() => { setFile(null); setResult(null); }} style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(215,15%,45%)" }}><X size={16} /></button>
                </div>
                <Waveform playing={playing} />
                <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center" }}>
                  <button onClick={() => setPlaying(!playing)} style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(167,139,250,0.2)", border: "1px solid rgba(167,139,250,0.4)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {playing ? <Pause size={16} color="#a78bfa" /> : <Play size={16} color="#a78bfa" />}
                  </button>
                  <div className="progress-bar" style={{ flex: 1 }}>
                    <div className="progress-fill" style={{ width: "0%", background: "linear-gradient(90deg,#8b5cf6,#a78bfa)" }} />
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)" }}>0:00 / 2:34</span>
                </div>
              </div>
            )}
            <input ref={fileRef} type="file" accept=".mp3,.wav,.m4a,.ogg,.aac" style={{ display: "none" }} onChange={e => setFile(e.target.files?.[0] ?? null)} />

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button className="btn-ghost btn-sm" style={{ flex: 1, justifyContent: "center" }} onClick={() => { setFile(new File([], "demo_call_recording.mp3")); }}>
                <Upload size={13} /> Load Demo Recording
              </button>
              <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={runScan} disabled={scanning || !file}>
                {scanning ? <><Loader2 size={15} className="animate-spin" /> Analyzing...</> : <><Mic size={15} /> Analyze Voice</>}
              </button>
            </div>
          </div>

          {/* Pipeline */}
          {(scanning || result) && (
            <div className="card">
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 14 }}>Voice AI Pipeline</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {PIPELINE.map((s, i) => (
                  <div key={s}>
                    <div className={`pipeline-step ${i < done ? "done" : i === step ? "active" : ""}`}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: i < done ? "rgba(16,185,129,0.2)" : i === step ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.04)", flexShrink: 0 }}>
                        {i < done ? <CheckCircle2 size={12} color="#34d399" /> : i === step ? <Loader2 size={12} color="#a78bfa" className="animate-spin" /> : <span style={{ fontSize: "0.65rem", color: "hsl(215,15%,40%)" }}>{i+1}</span>}
                      </div>
                      <span style={{ fontSize: "0.8rem" }}>{s}</span>
                      {i === step && <span style={{ marginLeft: "auto", fontSize: "0.7rem", color: "#a78bfa" }}>Running…</span>}
                    </div>
                    {i < PIPELINE.length - 1 && <div className="pipeline-connector" />}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Transcript */}
          <AnimatePresence>
            {result && (
              <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 12 }}>📝 Whisper Transcript</h3>
                <div style={{ background: "rgba(255,255,255,0.02)", borderRadius: 8, padding: 14, border: "1px solid rgba(255,255,255,0.05)", fontSize: "0.82rem", lineHeight: 1.7, color: "hsl(215,20%,70%)", fontFamily: "'JetBrains Mono',monospace" }}>
                  {result.transcript}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 12 }}>
                  <span style={{ fontSize: "0.72rem", color: "hsl(215,15%,45%)" }}>Detected keywords:</span>
                  {THREAT_KEYWORDS.map(k => <span key={k} className="badge badge-red">{k}</span>)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right — Results */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <AnimatePresence>
            {result ? (
              <motion.div key="res" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                {/* Deepfake Score */}
                <div className="card" style={{ marginBottom: 16, textAlign: "center" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "hsl(215,15%,45%)", letterSpacing: "0.1em", marginBottom: 12 }}>DEEPFAKE CONFIDENCE</div>
                  <div style={{ position: "relative", width: 110, height: 110, margin: "0 auto 12px" }}>
                    <svg viewBox="0 0 110 110" style={{ width: 110, height: 110, transform: "rotate(-90deg)" }}>
                      <circle cx="55" cy="55" r="44" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="9" />
                      <circle cx="55" cy="55" r="44" fill="none" stroke="#f87171" strokeWidth="9"
                        strokeDasharray={`${2 * Math.PI * 44}`}
                        strokeDashoffset={`${2 * Math.PI * 44 * (1 - result.deepfake / 100)}`}
                        strokeLinecap="round" />
                    </svg>
                    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: "1.6rem", fontWeight: 900, fontFamily: "'Space Grotesk',sans-serif", color: "#f87171" }}>{result.deepfake}%</span>
                    </div>
                  </div>
                  <div className="badge badge-red" style={{ fontSize: "0.78rem", padding: "4px 14px" }}>
                    {result.aiGenerated ? "⚡ AI-GENERATED VOICE DETECTED" : "Natural Voice"}
                  </div>
                  <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, fontSize: "0.78rem", color: "#fca5a5" }}>
                    🎭 Impersonating: <strong>{result.impersonation}</strong>
                  </div>
                </div>

                {/* Emotion Analysis */}
                <div className="card" style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 14 }}>🧠 Manipulation Tactics Detected</h3>
                  {EMOTIONS.map(e => (
                    <div key={e.label} style={{ marginBottom: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span style={{ fontSize: "0.78rem", fontWeight: 500 }}>{e.label}</span>
                        <span style={{ fontSize: "0.78rem", fontWeight: 700, color: e.color }}>{e.value}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${e.value}%`, background: e.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="card" style={{ border: "1px solid rgba(239,68,68,0.25)", background: "rgba(239,68,68,0.04)" }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 10, color: "#f87171" }}>🚨 Immediate Actions</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <a href="tel:1930" className="btn-danger btn-sm" style={{ justifyContent: "center" }}>📞 Report to Cyber Helpline 1930</a>
                    <button className="btn-ghost btn-sm" style={{ justifyContent: "center" }}>📄 Download Voice Analysis Report</button>
                    <button className="btn-ghost btn-sm" style={{ justifyContent: "center" }}>🚔 Forward to Police Investigation</button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" className="card" style={{ textAlign: "center", padding: "60px 24px" }}>
                <Mic size={40} color="hsl(215,15%,30%)" style={{ margin: "0 auto 14px" }} />
                <p style={{ color: "hsl(215,20%,50%)", fontSize: "0.88rem", fontWeight: 600 }}>Upload audio to analyze</p>
                <p style={{ color: "hsl(215,15%,38%)", fontSize: "0.78rem", marginTop: 6 }}>Supports MP3, WAV, M4A, OGG</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
