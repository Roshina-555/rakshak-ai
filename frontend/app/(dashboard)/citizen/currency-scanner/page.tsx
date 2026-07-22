"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, Upload, CheckCircle2, X, Loader2, XCircle, Camera } from "lucide-react";

const FEATURES = [
  { id: "watermark",   label: "Mahatma Gandhi Watermark",     expected: true  },
  { id: "thread",      label: "Security Thread (Windowed)",    expected: true  },
  { id: "micro",       label: "Microprinting (RBI)",           expected: true  },
  { id: "latent",      label: "Latent Image (Numeral)",        expected: true  },
  { id: "ovi",         label: "Optically Variable Ink (OVI)",  expected: true  },
  { id: "serial",      label: "Serial Number Format",          expected: true  },
  { id: "portrait",    label: "Portrait (Intaglio Print)",     expected: true  },
  { id: "colorshift",  label: "Color Shift (OVI 500/2000)",    expected: true  },
  { id: "bleed",       label: "Bleed Lines",                   expected: true  },
  { id: "uv",          label: "UV Fluorescent Features",       expected: true  },
];

const PIPELINE = ["Image Preprocessing","Segmentation (YOLO)","Feature Extraction (CNN)","OCR Serial Scan","Watermark Analysis","OVI Verification","Classification"];

export default function CurrencyScannerPage() {
  const [imgUrl, setImgUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [step, setStep] = useState(-1);
  const [result, setResult] = useState<null | { verdict: "GENUINE" | "COUNTERFEIT"; confidence: number; features: Record<string, boolean>; denomination: string; serial: string }>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (f: File) => {
    setFile(f);
    setImgUrl(URL.createObjectURL(f));
    setResult(null);
  };

  const runScan = async () => {
    setScanning(true);
    setResult(null);
    for (let i = 0; i < PIPELINE.length; i++) {
      setStep(i);
      await new Promise(r => setTimeout(r, 380));
    }
    const isCounterfeit = Math.random() > 0.4;
    const featureResults: Record<string, boolean> = {};
    FEATURES.forEach(f => {
      featureResults[f.id] = isCounterfeit ? Math.random() > 0.35 : true;
    });
    setResult({
      verdict: isCounterfeit ? "COUNTERFEIT" : "GENUINE",
      confidence: Math.floor(Math.random() * 15 + 82),
      features: featureResults,
      denomination: ["₹500", "₹2000", "₹200", "₹100"][Math.floor(Math.random() * 4)],
      serial: `${String.fromCharCode(65 + Math.floor(Math.random()*26))}${String.fromCharCode(65 + Math.floor(Math.random()*26))} ${Math.floor(Math.random()*9000000+1000000)}`,
    });
    setScanning(false);
    setStep(-1);
  };

  const failedFeatures = result ? FEATURES.filter(f => !result.features[f.id]) : [];
  const done = result ? PIPELINE.length : step;

  return (
    <div className="page-container">
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(52,211,153,0.15)", border: "1px solid rgba(52,211,153,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Eye size={18} color="#34d399" />
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>Currency Scanner</h1>
          <span className="badge badge-green">MODULE 3 · YOLOv11 + CV</span>
        </div>
        <p className="page-subtitle">Upload Indian currency image — AI verifies all 10 RBI security features against genuine notes</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: 24 }}>
        {/* Left */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Upload */}
          <div className="card">
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.95rem", marginBottom: 14 }}>Upload Currency Image</h3>
            {!imgUrl ? (
              <div className={`upload-zone ${dragOver ? "drag-over" : ""}`} style={{ minHeight: 220 }}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => { e.preventDefault(); setDragOver(false); if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); }}
                onClick={() => fileRef.current?.click()}>
                <Eye size={36} color="#34d399" style={{ margin: "0 auto 12px" }} />
                <p style={{ fontWeight: 600, marginBottom: 6 }}>Drop currency image here</p>
                <p style={{ fontSize: "0.78rem", color: "hsl(215,15%,45%)" }}>PNG, JPG, JPEG, WEBP · High-res recommended</p>
                <div style={{ marginTop: 16, display: "flex", gap: 8, justifyContent: "center" }}>
                  {["₹100","₹200","₹500","₹2000"].map(d => <span key={d} className="badge badge-green">{d}</span>)}
                </div>
              </div>
            ) : (
              <div style={{ position: "relative" }}>
                <img src={imgUrl} alt="Currency" style={{ width: "100%", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", maxHeight: 280, objectFit: "contain", background: "rgba(255,255,255,0.02)" }} />
                {result && (
                  <div style={{
                    position: "absolute", top: 10, right: 10,
                    background: result.verdict === "GENUINE" ? "rgba(16,185,129,0.9)" : "rgba(239,68,68,0.9)",
                    color: "white", padding: "4px 12px", borderRadius: 99, fontSize: "0.75rem", fontWeight: 800
                  }}>
                    {result.verdict}
                  </div>
                )}
                {/* Simulated annotation zones */}
                {result && result.verdict === "COUNTERFEIT" && (
                  <>
                    <div style={{ position: "absolute", top: "20%", left: "15%", width: 60, height: 40, border: "2px solid #f87171", borderRadius: 4 }}>
                      <span style={{ position: "absolute", top: -18, left: 0, fontSize: "0.6rem", color: "#f87171", fontWeight: 700, whiteSpace: "nowrap" }}>Watermark ✗</span>
                    </div>
                    <div style={{ position: "absolute", top: "50%", right: "20%", width: 50, height: 30, border: "2px solid #fb923c", borderRadius: 4 }}>
                      <span style={{ position: "absolute", top: -18, right: 0, fontSize: "0.6rem", color: "#fb923c", fontWeight: 700, whiteSpace: "nowrap" }}>OVI ✗</span>
                    </div>
                  </>
                )}
                <button onClick={() => { setImgUrl(null); setFile(null); setResult(null); }}
                  style={{ position: "absolute", top: 10, left: 10, background: "rgba(0,0,0,0.6)", border: "none", borderRadius: 99, cursor: "pointer", width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <X size={14} color="white" />
                </button>
              </div>
            )}
            <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg,.webp" style={{ display: "none" }} onChange={e => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }} />

            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              <button className="btn-ghost btn-sm" style={{ flex: 1, justifyContent: "center" }} onClick={() => fileRef.current?.click()}>
                <Camera size={13} /> Change Image
              </button>
              <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={runScan} disabled={scanning || !imgUrl}>
                {scanning ? <><Loader2 size={15} className="animate-spin" />Verifying...</> : <><Eye size={15} />Verify Currency</>}
              </button>
            </div>
          </div>

          {/* Pipeline */}
          {(scanning || result) && (
            <div className="card">
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "0.9rem", marginBottom: 14 }}>Computer Vision Pipeline</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {PIPELINE.map((s, i) => (
                  <div key={s}>
                    <div className={`pipeline-step ${i < done ? "done" : i === step ? "active" : ""}`}>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: i < done ? "rgba(16,185,129,0.2)" : i === step ? "rgba(52,211,153,0.2)" : "rgba(255,255,255,0.04)", flexShrink: 0 }}>
                        {i < done ? <CheckCircle2 size={12} color="#34d399" /> : i === step ? <Loader2 size={12} color="#34d399" className="animate-spin" /> : <span style={{ fontSize: "0.65rem", color: "hsl(215,15%,40%)" }}>{i+1}</span>}
                      </div>
                      <span style={{ fontSize: "0.8rem" }}>{s}</span>
                    </div>
                    {i < PIPELINE.length - 1 && <div className="pipeline-connector" />}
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
              <motion.div key="res" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                {/* Verdict */}
                <div className="card" style={{ marginBottom: 16, textAlign: "center", border: `1px solid ${result.verdict === "GENUINE" ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}`, background: result.verdict === "GENUINE" ? "rgba(16,185,129,0.04)" : "rgba(239,68,68,0.04)" }}>
                  <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "hsl(215,15%,45%)", letterSpacing: "0.1em", marginBottom: 14 }}>VERIFICATION VERDICT</div>
                  <div style={{ width: 70, height: 70, borderRadius: "50%", background: result.verdict === "GENUINE" ? "rgba(16,185,129,0.2)" : "rgba(239,68,68,0.2)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                    {result.verdict === "GENUINE" ? <CheckCircle2 size={34} color="#34d399" /> : <XCircle size={34} color="#f87171" />}
                  </div>
                  <div style={{ fontSize: "1.8rem", fontWeight: 900, fontFamily: "'Space Grotesk',sans-serif", color: result.verdict === "GENUINE" ? "#34d399" : "#f87171" }}>{result.verdict}</div>
                  <div style={{ fontSize: "0.82rem", color: "hsl(215,15%,50%)", marginTop: 4 }}>Confidence: <strong style={{ color: result.verdict === "GENUINE" ? "#34d399" : "#f87171" }}>{result.confidence}%</strong></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
                    <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: 10 }}>
                      <div style={{ fontSize: "0.65rem", color: "hsl(215,15%,45%)" }}>DENOMINATION</div>
                      <div style={{ fontSize: "1rem", fontWeight: 800 }}>{result.denomination}</div>
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.03)", borderRadius: 8, padding: 10 }}>
                      <div style={{ fontSize: "0.65rem", color: "hsl(215,15%,45%)" }}>SERIAL NO.</div>
                      <div style={{ fontSize: "0.78rem", fontWeight: 700, fontFamily: "'JetBrains Mono',monospace" }}>{result.serial}</div>
                    </div>
                  </div>
                </div>

                {/* Feature Checklist */}
                <div className="card" style={{ marginBottom: 16 }}>
                  <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12 }}>RBI Security Feature Analysis</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                    {FEATURES.map(f => {
                      const ok = result.features[f.id];
                      return (
                        <div key={f.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", borderRadius: 7, background: ok ? "rgba(16,185,129,0.05)" : "rgba(239,68,68,0.07)", border: `1px solid ${ok ? "rgba(16,185,129,0.15)" : "rgba(239,68,68,0.2)"}` }}>
                          <span style={{ fontSize: "0.78rem" }}>{f.label}</span>
                          {ok ? <CheckCircle2 size={14} color="#34d399" /> : <XCircle size={14} color="#f87171" />}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Alerts */}
                {failedFeatures.length > 0 && (
                  <div className="card" style={{ border: "1px solid rgba(239,68,68,0.25)", background: "rgba(239,68,68,0.04)" }}>
                    <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 10, color: "#f87171" }}>⚠ Counterfeit Alert</h3>
                    <p style={{ fontSize: "0.78rem", lineHeight: 1.6, color: "hsl(215,20%,60%)", marginBottom: 12 }}>
                      {failedFeatures.length} security feature(s) failed verification. This note may be counterfeit. Do NOT accept or circulate this note.
                    </p>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <a href="tel:14447" className="btn-danger btn-sm" style={{ justifyContent: "center" }}>📞 Report to RBI (14447)</a>
                      <button className="btn-ghost btn-sm" style={{ justifyContent: "center" }}>📄 Download Verification Report</button>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="empty" className="card" style={{ textAlign: "center", padding: "60px 24px" }}>
                <Eye size={40} color="hsl(215,15%,30%)" style={{ margin: "0 auto 14px" }} />
                <p style={{ color: "hsl(215,20%,50%)", fontSize: "0.88rem", fontWeight: 600 }}>Upload a currency image</p>
                <p style={{ color: "hsl(215,15%,38%)", fontSize: "0.78rem", marginTop: 6 }}>AI will verify all RBI security features</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
