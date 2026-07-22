"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, Copy, Download, ExternalLink, RefreshCw } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
  sources?: string[];
  time: string;
}

const QUICK_QUESTIONS = [
  "What is a Digital Arrest scam?",
  "How do I report a cyber fraud?",
  "Is UPI reversal possible after scam?",
  "What does IT Act Section 66D say?",
  "RBI guidelines on OTP sharing?",
  "How to freeze a suspicious account?",
];

const SOURCES = ["RBI","CERT-In","IT Act 2000","BNS 2023","CyberDost","NCRP","IPC"];

const AI_RESPONSES: Record<string, { text: string; sources: string[] }> = {
  default: {
    text: "I'm RAKSHAK AI's legal assistant, trained on RBI guidelines, CERT-In advisories, the IT Act, BNS 2023, and CyberDost resources. I can help you understand cyber fraud, your legal rights, and how to report crimes. What would you like to know?",
    sources: ["CERT-In", "CyberDost"],
  },
  "digital arrest": {
    text: "**Digital Arrest** is a fraud where scammers impersonate CBI/ED/NCB/police officers and claim you're under 'digital arrest' — keeping you on video call while demanding money to 'clear your name.'\n\n**Key facts:**\n• No law enforcement agency conducts digital arrests\n• Real officers never demand money over video calls\n• This is extortion under IPC Section 386/387\n\n**Immediate action:**\n1. Disconnect the call immediately\n2. Note the number and save screenshots\n3. File complaint at cybercrime.gov.in or call 1930\n4. Inform your nearest police station",
    sources: ["CyberDost", "IPC", "NCRP"],
  },
  "report": {
    text: "**How to report cyber fraud in India:**\n\n**Option 1 — National Cybercrime Portal**\ncybercrime.gov.in (24x7 available)\n\n**Option 2 — Cyber Helpline**\nCall 1930 (toll-free, 24x7)\n\n**Option 3 — Local Police**\nVisit your nearest cyber crime cell\n\n**Documents to collect:**\n• Screenshots of chats/calls\n• Transaction IDs and dates\n• Phone numbers/email IDs\n• Bank statements showing deductions\n\nComplaint must be filed within 72 hours for highest chance of fund freeze.",
    sources: ["NCRP", "CyberDost", "CERT-In"],
  },
  "upi": {
    text: "**UPI transaction reversal after fraud:**\n\nUnder RBI's Circular on Customer Protection (2019), banks MUST acknowledge fraud complaints within 3 working days.\n\n**Immediate steps:**\n1. Call your bank's fraud helpline immediately\n2. Request transaction freeze within 30 minutes if possible\n3. File police complaint (required for bank reversal)\n4. Email: customercare@npci.org.in with transaction details\n\n**Legal basis:** Section 43A IT Act + RBI Ombudsman Scheme\n\n⚠ Success rate is highest when reported within 4 hours of fraud.",
    sources: ["RBI", "IT Act 2000", "NCRP"],
  },
  "it act": {
    text: "**IT Act Section 66D — Cheating by personation using computer resource:**\n\nPunishes any person who cheats by personating another using a computer resource or communication device.\n\n**Punishment:** Imprisonment up to 3 years + fine up to ₹1 lakh\n\n**Application:** Directly applicable to:\n• Voice cloning scams\n• Fake government official calls\n• WhatsApp impersonation frauds\n• Phishing attacks\n\n**Related sections:**\n• 66C — Identity theft (3 yrs + ₹1L)\n• 66 — Hacking (3 yrs + ₹5L)\n• 43 — Penalty for computer damage",
    sources: ["IT Act 2000", "BNS 2023"],
  },
  "rbi": {
    text: "**RBI Guidelines on OTP Sharing:**\n\nAs per RBI Master Directions on Digital Payments:\n\n✅ **RBI never contacts customers directly**\n✅ **Banks never ask for OTP/CVV/PIN over phone**\n✅ Sharing OTP = full customer liability for loss\n\n**Official RBI advisory:**\n• Never share OTP, PIN, CVV, or password\n• RBI has no mechanism to 'freeze/unfreeze' individual accounts\n• Any call claiming to be from RBI is fraudulent\n\n**Report fake RBI calls:** 14440 (RBI helpline)",
    sources: ["RBI", "CyberDost"],
  },
  "freeze": {
    text: "**How to freeze a suspicious bank account:**\n\n**For victims:**\n1. Call your bank's fraud helpline immediately\n2. Request 'suspicious account freeze' citing Section 17A PMLA\n3. File FIR at local police (required for legal freeze)\n4. Submit to cybercrime.gov.in with FIR copy\n\n**For law enforcement:**\n• Under Section 102 CrPC, police can seize/freeze accounts\n• SFIO/ED can freeze under PMLA Section 17\n• Magistrate order required for >60 day freeze\n\n**Timeline:** Banks must freeze within 4 hours of verified fraud report.",
    sources: ["RBI", "IPC", "BNS 2023", "NCRP"],
  },
};

function getAIResponse(query: string): { text: string; sources: string[] } {
  const q = query.toLowerCase();
  if (q.includes("digital arrest") || q.includes("arrest")) return AI_RESPONSES["digital arrest"];
  if (q.includes("report") || q.includes("complain")) return AI_RESPONSES["report"];
  if (q.includes("upi") || q.includes("reversal") || q.includes("transfer")) return AI_RESPONSES["upi"];
  if (q.includes("it act") || q.includes("66d") || q.includes("section")) return AI_RESPONSES["it act"];
  if (q.includes("rbi") || q.includes("otp")) return AI_RESPONSES["rbi"];
  if (q.includes("freeze") || q.includes("account")) return AI_RESPONSES["freeze"];
  return AI_RESPONSES["default"];
}

function formatText(text: string) {
  return text.split("\n").map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return <p key={i} style={{ fontWeight: 700, color: "#60a5fa", marginBottom: 4 }}>{line.replace(/\*\*/g, "")}</p>;
    }
    if (line.startsWith("•") || line.startsWith("✅") || line.startsWith("⚠")) {
      return <p key={i} style={{ paddingLeft: 8, marginBottom: 3, color: "hsl(215,20%,70%)" }}>{line}</p>;
    }
    if (/^\d+\./.test(line)) {
      return <p key={i} style={{ paddingLeft: 8, marginBottom: 3 }}>{line}</p>;
    }
    return <p key={i} style={{ marginBottom: 4 }}>{line.replace(/\*\*(.*?)\*\*/g, "$1")}</p>;
  });
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "ai", content: AI_RESPONSES.default.text, sources: AI_RESPONSES.default.sources, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: text, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    await new Promise(r => setTimeout(r, 900 + Math.random() * 600));
    const resp = getAIResponse(text);
    const aiMsg: Message = { id: Date.now() + 1, role: "ai", content: resp.text, sources: resp.sources, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setMessages(prev => [...prev, aiMsg]);
    setTyping(false);
  };

  return (
    <div className="page-container" style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 64px)" }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "rgba(236,72,153,0.15)", border: "1px solid rgba(236,72,153,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Bot size={18} color="#ec4899" />
          </div>
          <h1 className="page-title" style={{ margin: 0 }}>AI Legal Assistant</h1>
          <span className="badge badge-pink">MODULE 6 · RAG + LangChain</span>
        </div>
        <p className="page-subtitle">Ask about cyber laws, scam prevention, RBI guidelines &amp; how to report fraud</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 20, flex: 1, overflow: "hidden" }}>
        {/* Chat Window */}
        <div className="card" style={{ display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
          {/* Header */}
          <div style={{ padding: "14px 20px", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#ec4899,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Bot size={18} color="white" />
            </div>
            <div>
              <div style={{ fontSize: "0.88rem", fontWeight: 700 }}>RAKSHAK Legal AI</div>
              <div style={{ fontSize: "0.7rem", color: "hsl(215,15%,45%)", display: "flex", gap: 5, alignItems: "center" }}>
                <span className="status-dot status-online" />RAG-powered · RBI + CERT-In + IT Act trained
              </div>
            </div>
            <button className="btn-ghost btn-sm btn-icon" style={{ marginLeft: "auto" }} onClick={() => setMessages([{ id: 0, role: "ai", content: AI_RESPONSES.default.text, sources: AI_RESPONSES.default.sources, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }])}>
              <RefreshCw size={13} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: 16 }}>
            {messages.map(msg => (
              <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                style={{ display: "flex", flexDirection: "column", alignItems: msg.role === "user" ? "flex-end" : "flex-start" }}>
                {msg.role === "ai" && (
                  <div style={{ display: "flex", gap: 8, alignItems: "flex-start", maxWidth: "85%" }}>
                    <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#ec4899,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <Bot size={14} color="white" />
                    </div>
                    <div>
                      <div className="chat-bubble-ai">
                        <div style={{ fontSize: "0.85rem", lineHeight: 1.65 }}>{formatText(msg.content)}</div>
                        {msg.sources && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 10 }}>
                            {msg.sources.map(s => (
                              <span key={s} style={{ fontSize: "0.68rem", background: "rgba(59,130,246,0.15)", color: "#93c5fd", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 99, padding: "2px 8px" }}>📚 {s}</span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                        <span style={{ fontSize: "0.68rem", color: "hsl(215,15%,38%)" }}>{msg.time}</span>
                        <button onClick={() => navigator.clipboard?.writeText(msg.content)} style={{ background: "none", border: "none", cursor: "pointer", color: "hsl(215,15%,38%)" }} title="Copy"><Copy size={11} /></button>
                      </div>
                    </div>
                  </div>
                )}
                {msg.role === "user" && (
                  <div>
                    <div className="chat-bubble-user">
                      <span style={{ fontSize: "0.85rem" }}>{msg.content}</span>
                    </div>
                    <div style={{ textAlign: "right", marginTop: 4 }}>
                      <span style={{ fontSize: "0.68rem", color: "hsl(215,15%,38%)" }}>{msg.time}</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
            {typing && (
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#ec4899,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Bot size={14} color="white" />
                </div>
                <div className="chat-bubble-ai" style={{ padding: "12px 16px" }}>
                  <div className="typing-dots"><span /><span /><span /></div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(255,255,255,0.04)", display: "flex", gap: 6, flexWrap: "wrap" }}>
            {QUICK_QUESTIONS.slice(0, 3).map(q => (
              <button key={q} onClick={() => sendMessage(q)} style={{ fontSize: "0.72rem", background: "rgba(236,72,153,0.1)", border: "1px solid rgba(236,72,153,0.2)", color: "#f9a8d4", borderRadius: 99, padding: "4px 10px", cursor: "pointer", whiteSpace: "nowrap" }}>{q}</button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 10 }}>
            <input className="input" placeholder="Ask about cyber laws, scam prevention, how to report fraud…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && sendMessage(input)} style={{ flex: 1, height: 42 }} />
            <button className="btn-primary" style={{ padding: "0 16px", height: 42 }} onClick={() => sendMessage(input)} disabled={!input.trim() || typing}>
              <Send size={16} />
            </button>
          </div>
        </div>

        {/* Side Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card">
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12 }}>📚 Knowledge Sources</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              {SOURCES.map(s => (
                <div key={s} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "7px 8px", borderRadius: 7, background: "rgba(255,255,255,0.02)" }}>
                  <span style={{ fontSize: "0.78rem" }}>{s}</span>
                  <span className="status-dot status-online" />
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, marginBottom: 12 }}>❓ More Questions</h3>
            {QUICK_QUESTIONS.slice(3).map(q => (
              <button key={q} onClick={() => sendMessage(q)} style={{ width: "100%", textAlign: "left", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 7, padding: "8px 10px", cursor: "pointer", fontSize: "0.78rem", color: "hsl(215,20%,65%)", marginBottom: 6, display: "block" }}>{q}</button>
            ))}
          </div>
          <div className="card" style={{ border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.04)" }}>
            <h3 style={{ fontSize: "0.85rem", fontWeight: 700, color: "#f87171", marginBottom: 10 }}>🆘 Emergency</h3>
            <a href="tel:1930" className="btn-danger btn-sm w-full" style={{ justifyContent: "center", marginBottom: 8 }}>📞 1930 Cyber Helpline</a>
            <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer" className="btn-ghost btn-sm w-full" style={{ justifyContent: "center", fontSize: "0.75rem" }}>
              <ExternalLink size={11} />cybercrime.gov.in
            </a>
          </div>
          <button className="btn-ghost btn-sm w-full" style={{ justifyContent: "center" }}><Download size={13} />Download Conversation</button>
        </div>
      </div>
    </div>
  );
}
