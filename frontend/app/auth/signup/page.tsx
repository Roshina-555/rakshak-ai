"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, ChevronRight, User, Building, CheckCircle2, Eye, EyeOff, Mail, Lock, Phone } from "lucide-react";

const STEPS = ["Role", "Account", "Verify"];
const ROLES = [
  { id: "citizen", label: "Citizen", icon: User, desc: "Report scams, get AI protection", color: "#60a5fa" },
  { id: "police", label: "Police Officer", icon: Shield, desc: "Manage investigations & cases", color: "#34d399" },
  { id: "cyber", label: "Cyber Cell", icon: Building, desc: "Full analytics & admin access", color: "#a78bfa" },
];

export default function SignupPage() {
  const [step, setStep] = useState(0);
  const [role, setRole] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", otp: "" });

  const handleNext = async () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setLoading(true);
      await new Promise(r => setTimeout(r, 1600));
      setLoading(false);
      window.location.href = "/dashboard";
    } else {
      setStep(s => s + 1);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "hsl(220,27%,4%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "10%", right: "5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-15%", left: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(16,185,129,0.06) 0%, transparent 70%)" }} />
      </div>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} style={{ width: "100%", maxWidth: 500, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#10b981)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
            <Shield size={24} color="white" />
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1.4rem" }}>
            <span style={{ color: "#60a5fa" }}>RAKSHAK</span><span style={{ color: "#34d399" }}> AI</span>
          </h1>
          <p style={{ color: "hsl(215,20%,50%)", fontSize: "0.8rem", marginTop: 3 }}>Create your secure account</p>
        </div>

        {/* Step indicators */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0, marginBottom: 28 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", background: i <= step ? "linear-gradient(135deg,#3b82f6,#10b981)" : "rgba(255,255,255,0.06)", border: i <= step ? "none" : "1px solid rgba(255,255,255,0.1)", transition: "all 0.3s", fontSize: "0.8rem", fontWeight: 700 }}>
                  {i < step ? <CheckCircle2 size={16} color="white" /> : <span style={{ color: i === step ? "white" : "hsl(215,15%,40%)" }}>{i + 1}</span>}
                </div>
                <span style={{ fontSize: "0.68rem", color: i <= step ? "#60a5fa" : "hsl(215,15%,38%)", fontWeight: 600 }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div style={{ width: 60, height: 1, background: i < step ? "rgba(59,130,246,0.4)" : "rgba(255,255,255,0.07)", margin: "0 8px", marginBottom: 20 }} />}
            </div>
          ))}
        </div>

        <div className="card-glass" style={{ padding: 32 }}>
          {step === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: 6 }}>Choose your role</h2>
              <p style={{ color: "hsl(215,20%,50%)", fontSize: "0.82rem", marginBottom: 20 }}>Your role determines your access level</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {ROLES.map(r => (
                  <button key={r.id} onClick={() => setRole(r.id)} style={{ padding: "16px", borderRadius: 10, border: `1px solid ${role === r.id ? r.color + "60" : "rgba(255,255,255,0.06)"}`, background: role === r.id ? `${r.color}12` : "rgba(255,255,255,0.02)", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, textAlign: "left", transition: "all 0.2s" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: `${r.color}18`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <r.icon size={18} color={r.color} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.88rem", fontWeight: 700, color: role === r.id ? r.color : "hsl(215,25%,90%)" }}>{r.label}</div>
                      <div style={{ fontSize: "0.75rem", color: "hsl(215,15%,45%)", marginTop: 2 }}>{r.desc}</div>
                    </div>
                    {role === r.id && <CheckCircle2 size={18} color={r.color} style={{ marginLeft: "auto" }} />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: 16 }}>Account details</h2>
              <div className="form-group">
                <label className="input-label">Full Name</label>
                <div style={{ position: "relative" }}>
                  <User size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
                  <input className="input" placeholder="Aashish Gautam" style={{ paddingLeft: 34 }} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="input-label">Email Address</label>
                <div style={{ position: "relative" }}>
                  <Mail size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
                  <input className="input" type="email" placeholder="you@example.com" style={{ paddingLeft: 34 }} value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                </div>
              </div>
              <div className="form-group">
                <label className="input-label">Phone Number</label>
                <div style={{ position: "relative" }}>
                  <Phone size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
                  <input className="input" placeholder="+91 98765 43210" style={{ paddingLeft: 34 }} value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                </div>
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="input-label">Password</label>
                <div style={{ position: "relative" }}>
                  <Lock size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
                  <input className="input" type={showPwd ? "text" : "password"} placeholder="Min 8 characters" style={{ paddingLeft: 34, paddingRight: 34 }} value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "hsl(215,15%,40%)" }}>
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: "center" }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Mail size={26} color="#34d399" />
              </div>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.1rem", marginBottom: 8 }}>Verify your email</h2>
              <p style={{ color: "hsl(215,20%,50%)", fontSize: "0.82rem", marginBottom: 24 }}>We&apos;ve sent a 6-digit OTP to <strong style={{ color: "#60a5fa" }}>{form.email || "your email"}</strong></p>
              <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 20 }}>
                {[0,1,2,3,4,5].map(i => (
                  <input key={i} className="input" maxLength={1} style={{ width: 44, height: 52, textAlign: "center", fontSize: "1.2rem", fontWeight: 700, padding: "0" }} />
                ))}
              </div>
              <p style={{ fontSize: "0.78rem", color: "hsl(215,15%,40%)" }}>Didn&apos;t receive? <button style={{ background: "none", border: "none", color: "#60a5fa", cursor: "pointer", fontWeight: 600, fontSize: "0.78rem" }}>Resend OTP</button></p>
              <p style={{ fontSize: "0.72rem", color: "hsl(215,15%,32%)", marginTop: 8 }}>Demo: skip OTP, click Verify Account</p>
            </motion.div>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            {step > 0 && (
              <button className="btn-ghost" style={{ flex: "0 0 auto" }} onClick={() => setStep(s => s - 1)}>← Back</button>
            )}
            <button className="btn-primary w-full" style={{ justifyContent: "center" }} onClick={handleNext} disabled={(step === 0 && !role) || loading}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 15, height: 15, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                  Creating Account...
                </span>
              ) : step === 2 ? "Verify & Create Account" : `Continue →`}
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", fontSize: "0.8rem", color: "hsl(215,20%,45%)", marginTop: 20 }}>
          Already have an account?{" "}
          <Link href="/auth/login" style={{ color: "#60a5fa", fontWeight: 600, textDecoration: "none" }}>Sign in →</Link>
        </p>
      </motion.div>
    </div>
  );
}
