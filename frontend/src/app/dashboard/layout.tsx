"use client";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const getPageTitle = (pathname: string) => {
  if (pathname === "/dashboard") return "Dashboard Overview";
  if (pathname.includes("/patients")) return "Patient Management";
  if (pathname.includes("/doctors")) return "Doctor Directory";
  if (pathname.includes("/appointments")) return "Appointments";
  if (pathname.includes("/ai-chat")) return "AI Diagnosis Assistant";
  return "Dashboard";
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null; // Avoid hydration mismatch

  return (
    <div className="min-h-screen animated-bg text-white">
      <Sidebar />
      <div className="pl-64 flex flex-col min-h-screen">
        <Topbar title={getPageTitle(pathname)} />
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
