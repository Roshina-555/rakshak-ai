"use client";
import { useState } from "react";
import { Settings, User, Bell, Shield, Key, Globe, Save, Eye, EyeOff } from "lucide-react";

const TABS = [
  {id:"profile",label:"Profile",icon:User},
  {id:"security",label:"Security",icon:Shield},
  {id:"notifications",label:"Notifications",icon:Bell},
  {id:"api",label:"API Keys",icon:Key},
];

export default function SettingsPage() {
  const [tab, setTab] = useState("profile");
  const [showKey, setShowKey] = useState(false);
  const [notifs, setNotifs] = useState({email:true,sms:true,critical:true,weekly:false,fraud_alerts:true});
  const [saved, setSaved] = useState(false);

  const save = () => { setSaved(true); setTimeout(()=>setSaved(false),2000); };

  return (
    <div className="page-container">
      <div style={{marginBottom:28}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
          <div style={{width:38,height:38,borderRadius:10,background:"rgba(100,116,139,0.2)",border:"1px solid rgba(100,116,139,0.3)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Settings size={18} color="#94a3b8" />
          </div>
          <h1 className="page-title" style={{margin:0}}>Settings</h1>
        </div>
        <p className="page-subtitle">Manage your account, security preferences &amp; API configuration</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"200px 1fr",gap:20}}>
        {/* Tabs */}
        <div className="card" style={{padding:"10px",height:"fit-content"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:8,border:"none",background:tab===t.id?"rgba(59,130,246,0.12)":"none",color:tab===t.id?"#60a5fa":"hsl(215,20%,55%)",cursor:"pointer",fontSize:"0.85rem",fontWeight:tab===t.id?600:500,marginBottom:4,textAlign:"left"}}>
              <t.icon size={15} />{t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="card">
          {tab==="profile" && (
            <div>
              <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"1rem",marginBottom:20}}>Profile Settings</h2>
              <div style={{display:"flex",gap:20,marginBottom:24,alignItems:"center"}}>
                <div style={{width:72,height:72,borderRadius:"50%",background:"linear-gradient(135deg,#3b82f6,#8b5cf6)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.5rem",fontWeight:800,color:"white"}}>A</div>
                <div>
                  <button className="btn-ghost btn-sm">Change Avatar</button>
                  <p style={{fontSize:"0.72rem",color:"hsl(215,15%,40%)",marginTop:6}}>JPG, PNG · Max 2MB</p>
                </div>
              </div>
              <div className="grid-2">
                {[{l:"Full Name",v:"Aashish Gautam"},{l:"Email",v:"Aashish1675kumar@gmail.com"},{l:"Phone",v:"+91 98765 43210"},{l:"Department",v:"Cyber Crime Cell"},{l:"Employee ID",v:"CYB-2024-0847"},{l:"Jurisdiction",v:"Maharashtra"}].map(f=>(
                  <div key={f.l} className="form-group" style={{marginBottom:0}}>
                    <label className="input-label">{f.l}</label>
                    <input className="input" defaultValue={f.v} />
                  </div>
                ))}
              </div>
              <div className="form-group" style={{marginTop:20}}>
                <label className="input-label">Role</label>
                <select className="input">
                  <option>Cyber Cell Admin</option>
                  <option>Police Officer</option>
                  <option>Citizen</option>
                </select>
              </div>
            </div>
          )}

          {tab==="security" && (
            <div>
              <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"1rem",marginBottom:20}}>Security Settings</h2>
              <div className="alert-banner alert-info" style={{marginBottom:20}}>
                <Shield size={14} />Two-factor authentication is currently <strong>enabled</strong>. Your account is secure.
              </div>
              <div className="form-group">
                <label className="input-label">Current Password</label>
                <input className="input" type="password" placeholder="••••••••" />
              </div>
              <div className="grid-2">
                <div className="form-group">
                  <label className="input-label">New Password</label>
                  <input className="input" type="password" placeholder="Min 12 characters" />
                </div>
                <div className="form-group">
                  <label className="input-label">Confirm New Password</label>
                  <input className="input" type="password" placeholder="Repeat password" />
                </div>
              </div>
              <div className="divider" />
              <h3 style={{fontSize:"0.9rem",fontWeight:700,marginBottom:14}}>Two-Factor Authentication</h3>
              {[{label:"Authenticator App (TOTP)",on:true},{label:"SMS OTP Backup",on:true},{label:"Email OTP",on:false}].map(i=>(
                <div key={i.label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
                  <span style={{fontSize:"0.85rem"}}>{i.label}</span>
                  <div style={{width:40,height:22,borderRadius:99,background:i.on?"#3b82f6":"rgba(255,255,255,0.1)",position:"relative",cursor:"pointer"}}>
                    <div style={{position:"absolute",top:3,left:i.on?20:3,width:16,height:16,borderRadius:"50%",background:"white",transition:"left 0.2s"}} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab==="notifications" && (
            <div>
              <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"1rem",marginBottom:20}}>Notification Preferences</h2>
              {[
                {k:"email",label:"Email Alerts",desc:"Receive fraud alerts via email"},
                {k:"sms",label:"SMS Notifications",desc:"Critical alerts via SMS to registered number"},
                {k:"critical",label:"Critical Risk Alerts",desc:"Immediate notification for CRITICAL risk scores"},
                {k:"fraud_alerts",label:"Fraud Pattern Alerts",desc:"New fraud patterns detected in your jurisdiction"},
                {k:"weekly",label:"Weekly Digest",desc:"Weekly intelligence summary report"},
              ].map(n=>(
                <div key={n.k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"14px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
                  <div>
                    <div style={{fontSize:"0.85rem",fontWeight:600,marginBottom:3}}>{n.label}</div>
                    <div style={{fontSize:"0.75rem",color:"hsl(215,15%,45%)"}}>{n.desc}</div>
                  </div>
                  <div onClick={()=>setNotifs(p=>({...p,[n.k]:!p[n.k as keyof typeof p]}))} style={{width:44,height:24,borderRadius:99,background:notifs[n.k as keyof typeof notifs]?"#3b82f6":"rgba(255,255,255,0.1)",position:"relative",cursor:"pointer",transition:"background 0.2s",flexShrink:0}}>
                    <div style={{position:"absolute",top:3,left:notifs[n.k as keyof typeof notifs]?23:3,width:18,height:18,borderRadius:"50%",background:"white",transition:"left 0.2s"}} />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab==="api" && (
            <div>
              <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"1rem",marginBottom:20}}>API Configuration</h2>
              <div className="alert-banner alert-warning" style={{marginBottom:20}}>
                <Key size={14} />API keys are sensitive. Never share them publicly.
              </div>
              {[
                {label:"RAKSHAK AI API Key",value:"rk_live_••••••••••••••••••••••••••••"},
                {label:"Groq API Key (LLM)",value:"gsk_••••••••••••••••••••••••••••••••"},
                {label:"Neo4j Aura URI",value:"neo4j+s://••••••••.databases.neo4j.io"},
              ].map(k=>(
                <div key={k.label} className="form-group">
                  <label className="input-label">{k.label}</label>
                  <div style={{position:"relative"}}>
                    <input className="input" type={showKey?"text":"password"} defaultValue={k.value} style={{paddingRight:40,fontFamily:"'JetBrains Mono',monospace",fontSize:"0.78rem"}} />
                    <button onClick={()=>setShowKey(!showKey)} style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"hsl(215,15%,40%)"}}>
                      {showKey?<EyeOff size={14}/>:<Eye size={14}/>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div style={{marginTop:24,display:"flex",justifyContent:"flex-end",gap:10}}>
            <button className="btn-ghost">Cancel</button>
            <button className="btn-primary" onClick={save} style={{minWidth:120,justifyContent:"center"}}>
              {saved?<><span style={{color:"#34d399"}}>✓</span> Saved!</>:<><Save size={14}/>Save Changes</>}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
