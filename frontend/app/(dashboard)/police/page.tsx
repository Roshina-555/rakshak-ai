"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Shield, TrendingUp, CheckCircle2, AlertTriangle, FileText, Download, Clock } from "lucide-react";

const MONTHLY = [
  { m:"Jan",scams:842,arrests:34},{m:"Feb",scams:917,arrests:41},{m:"Mar",scams:1102,arrests:52},
  {m:"Apr",scams:987,arrests:47},{m:"May",scams:1341,arrests:67},{m:"Jun",scams:1218,arrests:58},{m:"Jul",scams:1589,arrests:79},
];
const STATE_DATA = [
  {state:"MH",digital:342,phishing:218,voice:89},{state:"DL",digital:287,phishing:194,voice:112},
  {state:"JH",digital:156,phishing:412,voice:34},{state:"HR",digital:189,phishing:298,voice:67},
  {state:"KA",digital:134,phishing:167,voice:78},{state:"UP",digital:198,phishing:234,voice:91},
];
const CASES = [
  {id:"INV-2841",type:"Digital Arrest Ring",suspects:4,status:"ACTIVE",priority:"CRITICAL",assigned:"Insp. Sharma",updated:"1h ago"},
  {id:"INV-2840",type:"Voice Cloning Operation",suspects:2,status:"UNDER_INVESTIGATION",priority:"HIGH",assigned:"SI Priya",updated:"3h ago"},
  {id:"INV-2839",type:"Counterfeit Currency Network",suspects:7,status:"ARREST_MADE",priority:"HIGH",assigned:"Insp. Kumar",updated:"5h ago"},
  {id:"INV-2838",type:"Phishing Campaign",suspects:3,status:"ACTIVE",priority:"CRITICAL",assigned:"DSP Mehta",updated:"6h ago"},
  {id:"INV-2837",type:"Crypto Investment Fraud",suspects:5,status:"COURT",priority:"MEDIUM",assigned:"SI Nair",updated:"1d ago"},
];
const RECS = [
  {icon:"🎯",title:"Increase Jamtara surveillance",body:"340% increase detected — deploy digital forensics team immediately.",urgency:"CRITICAL"},
  {icon:"🤖",title:"Voice cloning alert",body:"New AI model targeting Mumbai banks. Alert HDFC, SBI, ICICI cyber teams.",urgency:"HIGH"},
  {icon:"🕸",title:"Money mule network",body:"14-account mule network found. Coordinate with RBI for simultaneous freeze.",urgency:"HIGH"},
  {icon:"📊",title:"Senior citizen campaign",body:"60+ age group accounts for 38% of losses. Launch awareness drive.",urgency:"MEDIUM"},
];
const PC: Record<string,string> = {CRITICAL:"#f87171",HIGH:"#fb923c",MEDIUM:"#fbbf24"};
const SC: Record<string,string> = {ACTIVE:"#f87171",UNDER_INVESTIGATION:"#fb923c",ARREST_MADE:"#34d399",COURT:"#60a5fa",CLOSED:"hsl(215,15%,45%)"};
const TT = ({active,payload,label}:{active?:boolean;payload?:Array<{name:string;value:number;color:string}>;label?:string}) =>
  active&&payload?.length ? (
    <div style={{background:"hsl(220,24%,10%)",border:"1px solid rgba(255,255,255,0.08)",borderRadius:10,padding:"10px 14px",fontSize:"0.8rem"}}>
      <p style={{fontWeight:700,marginBottom:6}}>{label}</p>
      {payload.map(p=><p key={p.name} style={{color:p.color}}>{p.name}: <strong>{p.value}</strong></p>)}
    </div>
  ) : null;

export default function PolicePage() {
  const [sf, setSf] = useState("all");
  const cases = sf==="all"?CASES:CASES.filter(c=>c.status===sf);
  return (
    <div className="page-container">
      <div style={{marginBottom:28}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
          <div style={{width:38,height:38,borderRadius:10,background:"rgba(6,182,212,0.15)",border:"1px solid rgba(6,182,212,0.3)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <Shield size={18} color="#06b6d4" />
          </div>
          <h1 className="page-title" style={{margin:0}}>Police Operations Dashboard</h1>
          <span className="badge badge-cyan">MODULE 7 · ADMIN</span>
          <span className="badge badge-red"><span className="status-dot status-online" style={{marginRight:4}}/>Live</span>
        </div>
        <p className="page-subtitle">Real-time case management, fraud analytics &amp; AI-powered investigation intelligence</p>
      </div>
      <div className="grid-4" style={{marginBottom:24}}>
        {[
          {label:"Cases This Month",value:"1,589",change:"+18%",icon:FileText,color:"#60a5fa"},
          {label:"Arrests Facilitated",value:"79",change:"+23%",icon:CheckCircle2,color:"#34d399"},
          {label:"Amount Recovered",value:"₹42.1L",change:"+31%",icon:TrendingUp,color:"#fbbf24"},
          {label:"Active Investigations",value:"34",change:"+5",icon:AlertTriangle,color:"#f87171"},
        ].map((s,i)=>(
          <motion.div key={s.label} className="stat-card" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div style={{width:40,height:40,borderRadius:10,background:`${s.color}18`,border:`1px solid ${s.color}30`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                <s.icon size={18} color={s.color} />
              </div>
              <span style={{fontSize:"0.72rem",color:"#34d399",fontWeight:700,background:"rgba(16,185,129,0.12)",padding:"2px 8px",borderRadius:99}}>{s.change}</span>
            </div>
            <div style={{fontSize:"1.7rem",fontWeight:800,fontFamily:"'Space Grotesk',sans-serif",color:s.color}}>{s.value}</div>
            <div style={{fontSize:"0.75rem",color:"hsl(215,20%,52%)",marginTop:4}}>{s.label}</div>
          </motion.div>
        ))}
      </div>
      <div className="grid-2" style={{marginBottom:24}}>
        <div className="card">
          <h3 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"0.9rem",marginBottom:4}}>Monthly Trends</h3>
          <p style={{fontSize:"0.75rem",color:"hsl(215,15%,45%)",marginBottom:16}}>Scams vs Arrests · 2024</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={MONTHLY}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="m" tick={{fill:"hsl(215,15%,45%)",fontSize:11}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill:"hsl(215,15%,45%)",fontSize:11}} axisLine={false} tickLine={false} />
              <Tooltip content={<TT/>} />
              <Line type="monotone" dataKey="scams" name="Scams" stroke="#f87171" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="arrests" name="Arrests" stroke="#34d399" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"0.9rem",marginBottom:4}}>State Breakdown</h3>
          <p style={{fontSize:"0.75rem",color:"hsl(215,15%,45%)",marginBottom:16}}>Top 6 states</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={STATE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="state" tick={{fill:"hsl(215,15%,45%)",fontSize:11}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill:"hsl(215,15%,45%)",fontSize:11}} axisLine={false} tickLine={false} />
              <Tooltip content={<TT/>} />
              <Bar dataKey="digital" name="Digital Arrest" stackId="a" fill="#f87171" />
              <Bar dataKey="phishing" name="Phishing" stackId="a" fill="#fb923c" />
              <Bar dataKey="voice" name="Voice Fraud" stackId="a" fill="#a78bfa" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid-2">
        <div className="card" style={{padding:0}}>
          <div style={{padding:"14px 20px",borderBottom:"1px solid rgba(255,255,255,0.05)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <h3 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"0.9rem"}}>Investigation Queue</h3>
            <div style={{display:"flex",gap:8}}>
              <select className="input" style={{height:30,fontSize:"0.75rem",width:160}} value={sf} onChange={e=>setSf(e.target.value)}>
                <option value="all">All Status</option>
                {["ACTIVE","UNDER_INVESTIGATION","ARREST_MADE","COURT","CLOSED"].map(s=><option key={s} value={s}>{s.replace(/_/g," ")}</option>)}
              </select>
              <button className="btn-ghost btn-sm"><Download size={13}/>Export</button>
            </div>
          </div>
          <div className="table-container" style={{border:"none",borderRadius:0}}>
            <table className="table">
              <thead><tr><th>Case ID</th><th>Type</th><th>Suspects</th><th>Status</th><th>Priority</th><th>Updated</th></tr></thead>
              <tbody>
                {cases.map(c=>(
                  <tr key={c.id} style={{cursor:"pointer"}}>
                    <td><span style={{fontFamily:"'JetBrains Mono',monospace",fontSize:"0.78rem",color:"#60a5fa"}}>{c.id}</span></td>
                    <td><span style={{fontSize:"0.8rem",fontWeight:600}}>{c.type}</span><br/><span style={{fontSize:"0.7rem",color:"hsl(215,15%,45%)"}}>{c.assigned}</span></td>
                    <td style={{fontSize:"0.82rem",fontWeight:700}}>{c.suspects}</td>
                    <td><span style={{fontSize:"0.68rem",background:`${SC[c.status]}22`,color:SC[c.status],padding:"2px 8px",borderRadius:99,fontWeight:700}}>{c.status.replace(/_/g," ")}</span></td>
                    <td><span style={{fontSize:"0.72rem",color:PC[c.priority],fontWeight:700}}>{c.priority}</span></td>
                    <td style={{fontSize:"0.72rem",color:"hsl(215,15%,45%)"}}><Clock size={11} style={{display:"inline",marginRight:3}}/>{c.updated}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="card">
          <h3 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"0.9rem",marginBottom:16}}>🤖 AI Investigation Intelligence</h3>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {RECS.map((r,i)=>(
              <div key={i} style={{padding:"12px 14px",borderRadius:10,background:"rgba(255,255,255,0.02)",border:`1px solid ${PC[r.urgency]}30`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
                  <span style={{fontSize:"0.85rem",fontWeight:700}}>{r.icon} {r.title}</span>
                  <span style={{fontSize:"0.65rem",background:`${PC[r.urgency]}20`,color:PC[r.urgency],padding:"2px 7px",borderRadius:99,fontWeight:700,flexShrink:0}}>{r.urgency}</span>
                </div>
                <p style={{fontSize:"0.78rem",color:"hsl(215,20%,60%)",lineHeight:1.55}}>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
