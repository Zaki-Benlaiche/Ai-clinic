"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: "📊" },
  { href: "/dashboard/patients", label: "Patients", icon: "👥" },
  { href: "/dashboard/doctors", label: "Doctors", icon: "👨‍⚕️" },
  { href: "/dashboard/appointments", label: "Appointments", icon: "📅" },
  { href: "/dashboard/ai-chat", label: "AI Diagnosis", icon: "🧠" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 flex flex-col z-40 transition-all duration-300" style={{
      background: "rgba(10,22,40,0.95)",
      backdropFilter: "blur(20px)",
      borderRight: "1px solid var(--border-color)",
    }}>
      {/* Logo */}
      <div className="p-6 flex items-center gap-3" style={{ borderBottom: "1px solid var(--border-color)" }}>
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl animate-pulse-glow"
          style={{ background: "linear-gradient(135deg, #00d4ff, #0066ff)" }}>⚕️</div>
        <div>
          <div className="font-bold text-base gradient-text">AI Clinic</div>
          <div className="text-xs" style={{ color: "var(--text-secondary)" }}>Platform v1.0</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200"
                style={{
                  background: isActive ? "rgba(0,212,255,0.12)" : "transparent",
                  border: isActive ? "1px solid rgba(0,212,255,0.3)" : "1px solid transparent",
                  color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
                }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)"; }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
                {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: "var(--accent-primary)" }} />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4" style={{ borderTop: "1px solid var(--border-color)" }}>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all"
          style={{ color: "#ef4444" }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(239,68,68,0.1)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}
