"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  id: string;
  role: "system" | "user" | "ai";
  content: string;
  timestamp: Date;
}

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "system",
      content: "AI Diagnostic Assistant Initialized. State the patient's symptoms or upload lab parameters for pre-diagnosis analysis.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    // Mock AI response
    setTimeout(() => {
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: `Based on the provided parameters, confidence levels suggest:\n\n1. Viral Pharyngitis (87%)\n2. Allergic Rhinitis (54%)\n3. Streptococcal Infection (32%)\n\nRecommended action: Proceed with rapid strep test to eliminate bacterial vector.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMsg]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="animate-fade-up h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl animate-pulse-glow z-10 shadow-[0_0_20px_rgba(0,255,136,0.3)]" style={{ background: "rgba(0,255,136,0.15)", border: "1px solid rgba(0,255,136,0.4)" }}>🧠</div>
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--accent-green)" }}>AI Diagnostic Assistant</h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Secure neural link established. Ready for symptom analysis.</p>
        </div>
      </div>

      <div className="flex-1 glass-card rounded-3xl flex flex-col overflow-hidden border border-cyan-500/20 shadow-[0_0_40px_rgba(0,212,255,0.05)]">
        {/* Chat Feed */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-start gap-4 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                
                <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg shadow-lg ${
                  msg.role === "ai" ? "bg-green-500/20 text-green-400 border border-green-500/30" :
                  msg.role === "system" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" :
                  "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                }`}>
                  {msg.role === "ai" ? "🤖" : msg.role === "system" ? "⚙️" : "👨‍⚕️"}
                </div>
                
                <div className={`p-5 rounded-2xl whitespace-pre-wrap text-sm leading-relaxed ${
                  msg.role === "user" 
                    ? "bg-blue-500/10 border border-blue-500/20 text-blue-50" 
                    : msg.role === "ai"
                      ? "bg-green-500/5 border border-green-500/20 text-green-50 shadow-[0_0_15px_rgba(0,255,136,0.05)]"
                      : "bg-cyan-500/5 border border-cyan-500/20 text-cyan-200 font-mono tracking-wide text-xs uppercase"
                }`}>
                  {msg.content}
                  <div className={`text-[10px] mt-3 font-mono opacity-50 ${msg.role === "user" ? "text-right" : "text-left"}`}>
                    {msg.timestamp.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-3 bg-green-500/5 border border-green-500/20 p-4 rounded-2xl">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
                <span className="text-xs font-mono text-green-400 uppercase tracking-widest">Processing</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white/5 border-t border-white/10 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <input 
              type="text" 
              className="flex-1 bg-black/40 border border-cyan-500/20 rounded-2xl px-6 py-4 text-sm text-white focus:outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(0,212,255,0.2)] transition-all placeholder-slate-500"
              placeholder="Enter patient symptoms or query..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button 
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl shadow-lg transition-all ${
                input.trim() && !loading 
                  ? "bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(0,212,255,0.5)] cursor-pointer hover:scale-105" 
                  : "bg-white/10 text-white/30 cursor-not-allowed"
              }`}
              onClick={handleSend}
              disabled={!input.trim() || loading}
            >
              ➤
            </button>
          </div>
          <div className="text-center mt-3 text-[10px] text-slate-500 uppercase tracking-widest font-bold">
            Data transmission is end-to-end encrypted
          </div>
        </div>
      </div>
    </div>
  );
}
