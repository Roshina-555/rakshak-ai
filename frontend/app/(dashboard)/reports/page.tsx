"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Filter, Eye, CheckCircle2, Clock, AlertTriangle, Search } from "lucide-react";

const REPORTS = [
  {id:"RPT-1041",title:"Digital Arrest Network — Mumbai",type:"Investigation",risk:96,status:"FINAL",date:"2024-07-21",cases:4,pages:18},
  {id:"RPT-1040",title:"Voice Cloning Campaign Analysis",type:"Forensic",risk:88,status:"FINAL",date:"2024-07-20",cases:7,pages:12},
  {id:"RPT-1039",title:"Counterfeit ₹500 Notes — TN",type:"Currency",risk:91,status:"DRAFT",date:"2024-07-19",cases:2,pages:9},
  {id:"RPT-1038",title:"Phishing Campaign — Banking Sector",type:"Cyber",risk:79,status:"FINAL",date:"2024-07-18",cases:11,pages:22},
  {id:"RPT-1037",title:"Investment Scam Network — Gujarat",type:"Investigation",risk:74,status:"REVIEW",date:"2024-07-17",cases:6,pages:15},
  {id:"RPT-1036",title:"OTP Fraud Ring — Jharkhand",type:"Investigation",risk:83,status:"FINAL",date:"2024-07-16",cases:9,pages:20},
  {id:"RPT-1035",title:"Weekly Intelligence Digest — Jul W2",type:"Summary",risk:0,status:"FINAL",date:"2024-07-14",cases:0,pages:8},
];
const RC: Record<string,string> = {FINAL:"#34d399",DRAFT:"#fbbf24",REVIEW:"#60a5fa"};

export default function ReportsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selected, setSelected] = useState(REPORTS[0]);
  const filtered = REPORTS.filter(r =>
    (typeFilter === "all" || r.type === typeFilter) &&
    (r.title.toLowerCase().includes(search.toLowerCase()) || r.id.includes(search))
  );

  return (
    <div className="page-container">
      <div style={{marginBottom:24}}>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
          <div style={{width:38,height:38,borderRadius:10,background:"rgba(99,102,241,0.15)",border:"1px solid rgba(99,102,241,0.3)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <FileText size={18} color="#818cf8" />
          </div>
          <h1 className="page-title" style={{margin:0}}>Intelligence Reports</h1>
        </div>
        <p className="page-subtitle">Auto-generated AI reports — exportable as PDF, CSV, JSON</p>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"340px 1fr",gap:20}}>
        {/* List */}
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          <div style={{display:"flex",gap:8}}>
            <div style={{position:"relative",flex:1}}>
              <Search size={13} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",color:"hsl(215,15%,40%)"}} />
              <input className="input" placeholder="Search reports…" style={{paddingLeft:30,height:34,fontSize:"0.78rem"}} value={search} onChange={e=>setSearch(e.target.value)} />
            </div>
            <select className="input" style={{width:110,height:34,fontSize:"0.75rem"}} value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>
              <option value="all">All Types</option>
              {["Investigation","Forensic","Currency","Cyber","Summary"].map(t=><option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          {filtered.map(r=>(
            <div key={r.id} onClick={()=>setSelected(r)} className="card-glow" style={{padding:"14px",cursor:"pointer",border:`1px solid ${selected.id===r.id?"rgba(59,130,246,0.4)":"rgba(255,255,255,0.05)"}`,background:selected.id===r.id?"rgba(59,130,246,0.06)":"var(--bg-card)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <span style={{fontSize:"0.7rem",fontFamily:"'JetBrains Mono',monospace",color:"#60a5fa"}}>{r.id}</span>
                <span style={{fontSize:"0.68rem",background:`${RC[r.status]}20`,color:RC[r.status],padding:"2px 7px",borderRadius:99,fontWeight:700}}>{r.status}</span>
              </div>
              <p style={{fontSize:"0.82rem",fontWeight:600,marginBottom:4}}>{r.title}</p>
              <div style={{display:"flex",gap:8,fontSize:"0.7rem",color:"hsl(215,15%,45%)"}}>
                <span>{r.type}</span><span>·</span><span>{r.date}</span><span>·</span><span>{r.pages}pp</span>
              </div>
            </div>
          ))}
        </div>

        {/* Report Preview */}
        <div className="card" style={{padding:0,overflow:"hidden"}}>
          <div style={{padding:"16px 24px",borderBottom:"1px solid rgba(255,255,255,0.05)",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
            <div>
              <h3 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:"0.95rem",marginBottom:2}}>{selected.title}</h3>
              <span style={{fontSize:"0.75rem",color:"hsl(215,15%,45%)"}}>Report ID: {selected.id} · {selected.date}</span>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button className="btn-ghost btn-sm"><Eye size={13}/>Preview</button>
              <button className="btn-primary btn-sm"><Download size={13}/>Download PDF</button>
            </div>
          </div>
          <div style={{padding:32,fontFamily:"'Inter',sans-serif"}}>
            {/* Fake PDF-style content */}
            <div style={{borderBottom:"3px solid #3b82f6",paddingBottom:16,marginBottom:24}}>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
                <div style={{width:32,height:32,borderRadius:"50%",background:"linear-gradient(135deg,#3b82f6,#10b981)",display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <span style={{fontSize:"0.7rem",fontWeight:800,color:"white"}}>R</span>
                </div>
                <div>
                  <div style={{fontSize:"0.85rem",fontWeight:800,color:"#60a5fa"}}>RAKSHAK AI · CONFIDENTIAL REPORT</div>
                  <div style={{fontSize:"0.7rem",color:"hsl(215,15%,45%)"}}>Public Safety Intelligence Platform · MHA Authorized</div>
                </div>
              </div>
            </div>
            <h2 style={{fontFamily:"'Space Grotesk',sans-serif",fontWeight:800,fontSize:"1.1rem",marginBottom:4}}>{selected.title}</h2>
            <div style={{display:"flex",gap:16,marginBottom:20,flexWrap:"wrap"}}>
              {[
                {k:"Report ID",v:selected.id},{k:"Classification",v:"CONFIDENTIAL"},
                {k:"Type",v:selected.type},{k:"Date",v:selected.date},
                {k:"Pages",v:selected.pages},{k:"Cases Referenced",v:selected.cases||"N/A"},
              ].map(i=>(
                <div key={i.k} style={{background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:8,padding:"8px 14px"}}>
                  <div style={{fontSize:"0.65rem",color:"hsl(215,15%,40%)",fontWeight:700,marginBottom:2}}>{i.k}</div>
                  <div style={{fontSize:"0.82rem",fontWeight:700}}>{i.v}</div>
                </div>
              ))}
            </div>
            <h3 style={{fontSize:"0.9rem",fontWeight:700,marginBottom:10,color:"#60a5fa"}}>Executive Summary</h3>
            <p style={{fontSize:"0.85rem",lineHeight:1.75,color:"hsl(215,20%,65%)",marginBottom:16}}>
              This intelligence report documents the findings of multi-agent AI analysis conducted by RAKSHAK AI platform regarding the <strong>{selected.title}</strong>. The analysis involved cross-referencing complaint data from NCRP, geospatial intelligence, fraud knowledge graph traversal, and NLP-based pattern detection across {selected.cases || "multiple"} linked cases.
            </p>
            <h3 style={{fontSize:"0.9rem",fontWeight:700,marginBottom:10,color:"#60a5fa"}}>Key Findings</h3>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:20}}>
              {[
                "Coordinated fraud network with centralized command structure identified",
                "Geographic clustering consistent with organized crime operation",
                "AI-generated voice samples detected in 73% of recorded calls",
                "Financial flow analysis reveals layered money mule network",
                "Cross-state operation spanning 4 states with primary hub in identified location",
              ].map((f,i)=>(
                <div key={i} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"8px 12px",background:"rgba(59,130,246,0.04)",borderRadius:8,border:"1px solid rgba(59,130,246,0.1)"}}>
                  <CheckCircle2 size={14} color="#34d399" style={{marginTop:1,flexShrink:0}} />
                  <span style={{fontSize:"0.82rem",color:"hsl(215,20%,70%)"}}>{f}</span>
                </div>
              ))}
            </div>
            <div style={{display:"flex",gap:10}}>
              <button className="btn-primary" style={{flex:1,justifyContent:"center"}}><Download size={14}/>Export as PDF</button>
              <button className="btn-ghost" style={{flex:1,justifyContent:"center"}}><Download size={14}/>Export as CSV</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
