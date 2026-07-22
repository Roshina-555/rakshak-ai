"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Eye, EyeOff, ChevronRight, Lock, Mail, User, Phone, Building } from "lucide-react";

const ROLES = [
  { id: "citizen", label: "Citizen", icon: User, desc: "Access scam detection & AI assistant", color: "#60a5fa" },
  { id: "police", label: "Police Officer", icon: Shield, desc: "Full investigation dashboard", color: "#34d399" },
  { id: "admin", label: "Cyber Cell Admin", icon: Building, desc: "Complete system administration", color: "#a78bfa" },
];

export default function LoginPage() {
  const [role, setRole] = useState("citizen");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1800));
    setLoading(false);
    window.location.href = role === "citizen" ? "/citizen/scam-scanner" : "/dashboard";
  };

  return (
    <div style={{ minHeight: "100vh", background: "hsl(220,27%,4%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", overflow: "hidden" }}>
      {/* Background orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-10%", right: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)" }} />
      </div>

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} style={{ width: "100%", maxWidth: 480, position: "relative", zIndex: 1 }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "linear-gradient(135deg,#3b82f6,#10b981)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
            <Shield size={26} color="white" />
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 800, fontSize: "1.5rem" }}>
            <span style={{ color: "#60a5fa" }}>RAKSHAK</span><span style={{ color: "#34d399" }}> AI</span>
          </h1>
          <p style={{ color: "hsl(215,20%,55%)", fontSize: "0.85rem", marginTop: 4 }}>Public Safety Intelligence Platform</p>
        </div>

        {/* Card */}
        <div className="card-glass" style={{ padding: 32 }}>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: "1.2rem", marginBottom: 6 }}>Sign In to your account</h2>
          <p style={{ color: "hsl(215,20%,55%)", fontSize: "0.82rem", marginBottom: 24 }}>Select your role and enter credentials</p>

          {/* Role selector */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginBottom: 24 }}>
            {ROLES.map(r => (
              <button key={r.id} onClick={() => setRole(r.id)} style={{
                padding: "10px 8px", borderRadius: 10, border: `1px solid ${role === r.id ? r.color + "60" : "rgba(255,255,255,0.06)"}`,
                background: role === r.id ? `${r.color}15` : "rgba(255,255,255,0.02)",
                cursor: "pointer", textAlign: "center", transition: "all 0.2s"
              }}>
                <r.icon size={16} color={role === r.id ? r.color : "hsl(215,15%,40%)"} style={{ margin: "0 auto 4px" }} />
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: role === r.id ? r.color : "hsl(215,20%,55%)" }}>{r.label}</div>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="input-label">Email Address</label>
              <div style={{ position: "relative" }}>
                <Mail size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
                <input className="input" type="email" placeholder="officer@cybercell.gov.in" style={{ paddingLeft: 36 }} value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
              </div>
            </div>
            <div className="form-group">
              <label className="input-label">Password</label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "hsl(215,15%,40%)" }} />
                <input className="input" type={showPwd ? "text" : "password"} placeholder="Enter your password" style={{ paddingLeft: 36, paddingRight: 36 }} value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))} required />
                <button type="button" onClick={() => setShowPwd(!showPwd)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "hsl(215,15%,40%)" }}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.8rem", color: "hsl(215,20%,55%)", cursor: "pointer" }}>
                <input type="checkbox" style={{ accentColor: "#3b82f6" }} /> Remember me
              </label>
              <a href="#" style={{ fontSize: "0.8rem", color: "#60a5fa", textDecoration: "none" }}>Forgot password?</a>
            </div>
            <button type="submit" className="btn-primary w-full" style={{ justifyContent: "center", padding: "12px 0", fontSize: "0.9rem" }} disabled={loading}>
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                  Authenticating...
                </span>
              ) : (
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>Sign In <ChevronRight size={16} /></span>
              )}
            </button>
          </form>

          <p style={{ textAlign: "center", fontSize: "0.82rem", color: "hsl(215,20%,50%)", marginTop: 20 }}>
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" style={{ color: "#60a5fa", fontWeight: 600, textDecoration: "none" }}>Create one →</Link>
          </p>
          <p style={{ textAlign: "center", fontSize: "0.75rem", color: "hsl(215,15%,35%)", marginTop: 12 }}>
            Demo: any email + password → instant access
          </p>
        </div>

        {/* Gov logos row */}
        <div style={{ textAlign: "center", marginTop: 24, display: "flex", justifyContent: "center", gap: 20 }}>
          {["MHA", "CERT-In", "RBI", "NCRP"].map(org => (
            <span key={org} style={{ fontSize: "0.68rem", color: "hsl(215,15%,35%)", fontWeight: 600 }}>{org}</span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
