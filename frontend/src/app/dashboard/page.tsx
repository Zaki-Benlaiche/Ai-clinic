"use client";
import { useEffect, useState } from "react";
import { appointmentsApi } from "@/lib/api";
import Link from "next/link";

interface Stats {
  total_patients: number;
  total_doctors: number;
  total_appointments: number;
  pending_appointments: number;
  confirmed_appointments: number;
  completed_appointments: number;
}

const statCards = (stats: Stats) => [
  { label: "Total Patients", value: stats.total_patients, icon: "👥", color: "var(--accent-primary)", delta: "+12 this week", href: "/dashboard/patients" },
  { label: "Total Doctors", value: stats.total_doctors, icon: "👨‍⚕️", color: "var(--accent-purple)", delta: "Active staff", href: "/dashboard/doctors" },
  { label: "Appointments", value: stats.total_appointments, icon: "📅", color: "var(--accent-green)", delta: `${stats.pending_appointments} pending`, href: "/dashboard/appointments" },
  { label: "Completed", value: stats.completed_appointments, icon: "✅", color: "#fbbf24", delta: "This month", href: "/dashboard/appointments" },
];

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({
    total_patients: 0, total_doctors: 0, total_appointments: 0,
    pending_appointments: 0, confirmed_appointments: 0, completed_appointments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    appointmentsApi.stats()
      .then((res) => setStats(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-up">
      <div className="mb-8">
        <h2 className="text-3xl font-bold gradient-text">Welcome back 👋</h2>
        <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>Here&apos;s what&apos;s happening in your clinic today</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards(stats).map((card) => (
          <Link key={card.label} href={card.href}>
            <div className="glass-card p-6 rounded-2xl cursor-pointer group transition-all duration-300"
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,212,255,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.borderColor = ""; }}>
              <div className="flex items-start justify-between mb-4">
                <div className="text-3xl bg-cyan-500/10 w-12 h-12 rounded-xl flex items-center justify-center border border-cyan-500/20">{card.icon}</div>
                <div className="text-[10px] font-bold uppercase px-2 py-1 rounded-full tracking-wider" style={{ background: "rgba(0,212,255,0.1)", color: "var(--accent-primary)" }}>Live</div>
              </div>
              <div className="text-4xl font-extrabold mb-1" style={{ color: card.color }}>
                {loading ? "..." : card.value.toLocaleString()}
              </div>
              <div className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{card.label}</div>
              <div className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{card.delta}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Appointment Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-base font-semibold mb-5 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <span className="text-xl">📈</span> Appointment Status
          </h3>
          <div className="flex flex-col gap-4">
            {[
              { label: "Pending", value: stats.pending_appointments, total: stats.total_appointments, color: "#fbbf24" },
              { label: "Confirmed", value: stats.confirmed_appointments, total: stats.total_appointments, color: "var(--accent-primary)" },
              { label: "Completed", value: stats.completed_appointments, total: stats.total_appointments, color: "var(--accent-green)" },
            ].map((row) => (
              <div key={row.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium" style={{ color: "var(--text-secondary)" }}>{row.label}</span>
                  <span className="font-bold tracking-wide" style={{ color: row.color }}>{row.value}</span>
                </div>
                <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div className="h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_currentColor]"
                    style={{ width: row.total ? `${(row.value / row.total) * 100}%` : "0%", background: row.color, color: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-card p-6 rounded-2xl">
          <h3 className="text-base font-semibold mb-5 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
            <span className="text-xl">⚡</span> Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Add Patient", icon: "➕", href: "/dashboard/patients", color: "var(--accent-primary)" },
              { label: "Add Doctor", icon: "👨‍⚕️", href: "/dashboard/doctors", color: "var(--accent-purple)" },
              { label: "Book Appointment", icon: "📅", href: "/dashboard/appointments", color: "var(--accent-green)" },
              { label: "AI Diagnosis", icon: "🧠", href: "/dashboard/ai-chat", color: "#fbbf24" },
            ].map((action) => (
              <Link key={action.label} href={action.href}>
                <div className="p-5 rounded-2xl text-center cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
                  style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border-color)" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(0,212,255,0.08)"; (e.currentTarget as HTMLElement).style.borderColor = action.color; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-color)"; }}>
                  <div className="text-3xl mb-3">{action.icon}</div>
                  <div className="text-sm font-semibold tracking-wide" style={{ color: "var(--text-secondary)" }}>{action.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* AI Status Banner */}
      <div className="glass-card p-6 rounded-2xl flex flex-col md:flex-row md:items-center gap-4 relative overflow-hidden group">
        <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl animate-pulse-glow z-10" style={{ background: "rgba(0,255,136,0.15)", border: "1px solid rgba(0,255,136,0.3)" }}>🧠</div>
        <div className="z-10">
          <div className="font-bold text-base mb-1" style={{ color: "var(--accent-green)" }}>AI Diagnosis System — Online</div>
          <div className="text-sm" style={{ color: "var(--text-secondary)" }}>AI assistant is ready to analyze symptoms and provide expert medical recommendations.</div>
        </div>
        <Link href="/dashboard/ai-chat" className="md:ml-auto z-10 mt-2 md:mt-0">
          <button className="btn-primary px-6 py-2.5 shadow-[0_0_15px_rgba(0,255,136,0.4)]" style={{ background: "linear-gradient(135deg, #00ff88, #00cc66)", color: "#000" }}>Launch AI Chat →</button>
        </Link>
      </div>
    </div>
  );
}
