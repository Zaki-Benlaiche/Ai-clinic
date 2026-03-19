"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function LandingPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <div className="min-h-screen animated-bg text-white font-sans flex flex-col relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Nav */}
      <nav className="p-6 flex items-center justify-between z-10 glass-card mx-6 mt-6 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl animate-pulse-glow" style={{ background: "linear-gradient(135deg, #00d4ff, #0066ff)" }}>⚕️</div>
          <span className="font-bold text-xl gradient-text">AI Clinic</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="btn-ghost px-6 py-2">Log In</Link>
          <Link href="/register" className="btn-primary px-6 py-2 shadow-lg">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center z-10 relative">
        <label className="mb-6 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest glass-card" style={{ color: "var(--accent-primary)", border: "1px solid rgba(0, 212, 255, 0.3)" }}>
          Next-Gen Healthcare Management
        </label>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-fade-up tracking-tight max-w-4xl" style={{ lineHeight: 1.1 }}>
          The Future of <span className="gradient-text">Medical Diagnosis</span> is Here
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-12 animate-fade-up delay-75" style={{ color: "var(--text-secondary)" }}>
          Manage your clinic seamlessly with an intelligent platform that assists doctors, handles appointments, and leverages cutting-edge AI for rapid symtom analysis.
        </p>

        <div className="flex gap-4 animate-fade-up delay-150">
          <Link href="/login" className="btn-primary px-8 py-4 text-lg font-medium shadow-[0_0_20px_rgba(0,212,255,0.4)]">
            Go to Dashboard
          </Link>
          <a href="#features" className="btn-ghost px-8 py-4 text-lg font-medium">Explore Features</a>
        </div>
      </main>

      {/* Features Grid */}
      <section id="features" className="p-12 md:p-24 z-10 grid grid-cols-1 md:grid-cols-3 gap-8 mx-auto max-w-7xl">
        {[
          { icon: "🧠", title: "AI-Powered Pre-Diagnosis", desc: "Instantly analyze patient symptoms with our integrated AI engine before the consultation." },
          { icon: "📅", title: "Smart Scheduling", desc: "Automated booking and patient management that reduces no-shows and optimizes clinic workflow." },
          { icon: "📊", title: "Advanced Analytics", desc: "Real-time insights into your clinic's performance, from patient intake to revenue tracking." },
        ].map((feat, i) => (
          <div key={i} className="glass-card p-8 rounded-3xl transition-transform hover:-translate-y-2 hover:border-cyan-500/50">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-lg" style={{ background: "linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(0, 102, 255, 0.2))", border: "1px solid rgba(0, 212, 255, 0.4)" }}>
              {feat.icon}
            </div>
            <h3 className="text-xl font-bold mb-3" style={{ color: "var(--text-primary)" }}>{feat.title}</h3>
            <p style={{ color: "var(--text-secondary)" }}>{feat.desc}</p>
          </div>
        ))}
      </section>
      
      {/* Footer */}
      <footer className="p-8 text-center border-t z-10" style={{ borderColor: "var(--border-color)" }}>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>© {new Date().getFullYear()} AI Clinic Platform. Developed with ❤️</p>
      </footer>
    </div>
  );
}
