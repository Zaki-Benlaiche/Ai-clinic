"use client";
import { useEffect, useState } from "react";

export default function Topbar({ title }: { title: string }) {
  const [user, setUser] = useState<{ email: string; role: string } | null>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    }
    const tick = () => setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 flex items-center justify-between px-6 z-30 relative" style={{
      background: "rgba(10,22,40,0.9)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid var(--border-color)",
    }}>
      <div>
        <h1 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{title}</h1>
        <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm font-mono tracking-wider" style={{ color: "var(--accent-primary)" }}>{time}</div>
        <div className="flex items-center gap-3 glass-card px-4 py-2 rounded-xl transition-all hover:border-cyan-500/30 cursor-pointer">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shadow-lg" 
               style={{ background: "linear-gradient(135deg, #00d4ff, #0066ff)", color: "#fff" }}>
            {user?.email?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{user?.email?.split("@")[0] || "User Account"}</div>
            <div className="text-[10px] uppercase font-bold mt-0.5" style={{ color: "var(--accent-primary)" }}>{user?.role || "GUEST"}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
