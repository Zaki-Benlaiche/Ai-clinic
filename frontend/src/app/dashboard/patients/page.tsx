"use client";
import { useEffect, useState } from "react";
import { patientsApi } from "@/lib/api";

interface Patient {
  id: number;
  full_name: string;
  phone?: string;
  blood_type?: string;
  gender?: string;
  created_at?: string;
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ full_name: "", phone: "", blood_type: "unknown", gender: "other", user_id: 0 });
  const [saving, setSaving] = useState(false);

  const fetchPatients = (q = "") => {
    setLoading(true);
    patientsApi.list({ search: q, limit: 50 })
      .then(r => setPatients(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchPatients(); }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    fetchPatients(e.target.value);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await patientsApi.create(form as Record<string, unknown>);
      setShowModal(false);
      setForm({ full_name: "", phone: "", blood_type: "unknown", gender: "other", user_id: 0 });
      fetchPatients();
    } catch (err) { console.error(err); }
    setSaving(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this patient?")) return;
    await patientsApi.delete(id);
    fetchPatients();
  };

  const bloodTypeColor: Record<string, string> = {
    "A+": "#ef4444", "A-": "#f97316", "B+": "#3b82f6", "B-": "#8b5cf6",
    "AB+": "#ec4899", "AB-": "#14b8a6", "O+": "#00d4ff", "O-": "#00ff88", "unknown": "#64748b"
  };

  return (
    <div className="animate-fade-up">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>👥 Patients</h2>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>{patients.length} total records found in the AI Clinic database.</p>
        </div>
        <button className="btn-primary px-5 py-2.5 text-sm" onClick={() => setShowModal(true)}>+ Add Patient</button>
      </div>

      <div className="glass-card p-4 rounded-2xl mb-5">
        <div className="relative">
          <input className="input-field pl-10" placeholder="Search patient by name or ID..." value={search} onChange={handleSearch} />
          <span className="absolute left-3 top-2.5 text-lg opacity-50">🔍</span>
        </div>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ background: "rgba(0,212,255,0.05)", borderBottom: "1px solid var(--border-color)" }}>
                {["#", "Patient Name", "Phone", "Gender", "Blood Type", "Joined", "Actions"].map(h => (
                  <th key={h} className="px-6 py-4 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} className="text-center py-20" style={{ color: "var(--text-secondary)" }}>
                  <div className="animate-pulse-glow text-3xl mb-3">⏳</div>Scanning database...
                </td></tr>
              ) : patients.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-20" style={{ color: "var(--text-secondary)" }}>
                  <div className="text-4xl mb-4">👥</div>No patients found matching your search.
                </td></tr>
              ) : patients.map((p, i) => (
                <tr key={p.id} className="transition-all hover:bg-white/5" style={{ borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <td className="px-6 py-4 text-sm font-mono" style={{ color: "var(--text-secondary)" }}>{String(i + 1).padStart(2, "0")}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shadow-md"
                        style={{ background: "linear-gradient(135deg, #00d4ff, #0066ff)", color: "#fff" }}>
                        {p.full_name[0].toUpperCase()}
                      </div>
                      <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{p.full_name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: "var(--text-secondary)" }}>{p.phone || "—"}</td>
                  <td className="px-6 py-4 text-sm capitalize" style={{ color: "var(--text-secondary)" }}>{p.gender || "—"}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-bold px-3 py-1 rounded-full shadow-sm" style={{ background: `${bloodTypeColor[p.blood_type || "unknown"]}22`, color: bloodTypeColor[p.blood_type || "unknown"], border: `1px solid ${bloodTypeColor[p.blood_type || "unknown"]}44` }}>
                      {p.blood_type || "Unknown"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {p.created_at ? new Date(p.created_at).toLocaleDateString() : "—"}
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-xs px-4 py-1.5 rounded-lg transition-colors bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-medium" onClick={() => handleDelete(p.id)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(12px)" }}>
          <div className="glass-card p-8 rounded-3xl w-full max-w-md animate-fade-up border border-cyan-500/30 shadow-[0_0_40px_rgba(0,212,255,0.15)]">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>Add New Patient</h3>
                <p className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>Enter patient details for the registry</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors">✕</button>
            </div>
            <div className="flex flex-col gap-5">
              <div>
                <label className="text-xs font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Full Name *</label>
                <input className="input-field" placeholder="John Doe" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>User ID *</label>
                <input className="input-field" type="number" placeholder="User account ID" value={form.user_id || ""} onChange={e => setForm({ ...form, user_id: Number(e.target.value) })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Phone Number</label>
                  <input className="input-field" placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Blood Type</label>
                  <select className="input-field cursor-pointer" value={form.blood_type} onChange={e => setForm({ ...form, blood_type: e.target.value })}>
                    {["A+","A-","B+","B-","AB+","AB-","O+","O-","unknown"].map(t => <option key={t} value={t}>{t === "unknown" ? "Unknown" : t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium block mb-2" style={{ color: "var(--text-secondary)" }}>Gender Validation</label>
                <div className="grid grid-cols-3 gap-3">
                  {["male", "female", "other"].map((g) => (
                    <button key={g} type="button" className={`py-2 text-xs font-medium rounded-xl capitalize transition-all border ${form.gender === g ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/50" : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10"}`} onClick={() => setForm({ ...form, gender: g })}>
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
              <button className="btn-ghost flex-1 py-3 text-sm" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn-primary flex-1 py-3 text-sm shadow-[0_0_15px_rgba(0,212,255,0.4)]" onClick={handleSave} disabled={saving}>
                {saving ? "Registering..." : "Confirm & Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
