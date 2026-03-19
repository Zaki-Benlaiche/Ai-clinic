"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "", role: "admin" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await authApi.register(form);
      const res = await authApi.login(form.email, form.password);
      localStorage.setItem("access_token", res.data.access_token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.detail || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animated-bg min-h-screen flex items-center justify-center px-4 py-12">
      <div className="fixed top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ background: "var(--accent-primary)" }} />
      <div className="fixed bottom-1/4 right-1/4 w-60 h-60 rounded-full blur-3xl opacity-15 pointer-events-none" style={{ background: "var(--accent-purple)" }} />

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 text-3xl animate-pulse-glow" style={{ background: "linear-gradient(135deg, #00d4ff, #0066ff)" }}>⚕️</div>
          <h1 className="text-3xl font-bold gradient-text">Join AI Clinic</h1>
          <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>Create a new staff account</p>
        </div>

        <div className="glass-card p-8 rounded-2xl">
          <form onSubmit={handleRegister} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Email Address</label>
              <input type="email" className="input-field" placeholder="doctor@clinic.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Password</label>
              <input type="password" className="input-field" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Role</label>
              <select className="input-field" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="admin">System Admin</option>
                <option value="doctor">Doctor</option>
                <option value="receptionist">Receptionist</option>
              </select>
            </div>
            {error && (
              <div className="p-3 rounded-lg text-sm bg-red-500/10 border border-red-500/30 text-red-400">
                ⚠️ {error}
              </div>
            )}
            <button type="submit" disabled={loading} className="btn-primary py-3 w-full text-base mt-2 flex justify-center items-center gap-2" style={{ opacity: loading ? 0.7 : 1 }}>
              {loading ? "Creating account..." : <>Register <span className="text-xl">→</span></>}
            </button>
          </form>

          <div className="mt-6 pt-6 text-center text-sm border-t border-white/10" style={{ color: "var(--text-secondary)" }}>
            Already have an account?{" "}
            <Link href="/login" className="font-medium hover:underline" style={{ color: "var(--accent-primary)" }}>
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
