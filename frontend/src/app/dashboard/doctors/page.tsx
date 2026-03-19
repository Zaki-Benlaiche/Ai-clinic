"use client";
import { useEffect, useState } from "react";
import { doctorsApi } from "@/lib/api";

interface Doctor {
  id: number;
  full_name: string;
  specialty: string;
  phone?: string;
  experience_years?: number;
  rating?: number;
  consultation_fee?: number;
  available_days?: string;
}

const specialtyColors: Record<string, string> = {
  Cardiology: "#ef4444", Neurology: "#8b5cf6", Pediatrics: "#3b82f6",
  Dermatology: "#ec4899", Orthopedics: "#f97316", Psychiatry: "#14b8a6",
  General: "#00d4ff", Oncology: "#f43f5e",
};

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ full_name: "", specialty: "General", license_number: "", phone: "", experience_years: 0, consultation_fee: 0, user_id: 0 });

  const fetchDoctors = (q = "") => {
    setLoading(true);
    doctorsApi.list({ search: q, limit: 50 })
      .then(r => setDoctors(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchDoctors(); }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await doctorsApi.create(form as Record<string, unknown>);
      setShowModal(false);
      fetchDoctors();
    } catch (err) { console.error(err); }
    setSaving(false);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to remove this doctor from the registry?")) return;
    await doctorsApi.delete(id);
    fetchDoctors();
  };

  return (
    <div className="animate-fade-up">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold" style={{ color: "var(--text-primary)" }}>👨‍⚕️ Official Doctors</h2>
          <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>View and manage the {doctors.length} accredited automated & human specialists.</p>
        </div>
        <button className="btn-primary px-6 py-3 text-sm shadow-[0_0_20px_rgba(0,212,255,0.3)]" onClick={() => setShowModal(true)}>+ Register Specialist</button>
      </div>

      <div className="glass-card p-5 rounded-2xl mb-8 border border-white/5">
        <div className="relative">
          <input className="input-field pl-12 py-3" placeholder="Search by physician name or explicit specialty..." value={search}
            onChange={e => { setSearch(e.target.value); fetchDoctors(e.target.value); }} />
          <span className="absolute left-4 top-3 text-xl opacity-40">🔬</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-3 text-center py-24 glass-card rounded-3xl" style={{ color: "var(--text-secondary)" }}>
            <div className="text-4xl mb-4 animate-pulse-glow">🧬</div>Retrieving staff matrix...
          </div>
        ) : doctors.length === 0 ? (
          <div className="col-span-3 text-center py-24 glass-card rounded-3xl border-dashed border-2 border-white/10" style={{ color: "var(--text-secondary)" }}>
            <div className="text-5xl mb-4 opacity-50">👩‍🔬</div>No medical staff located.
          </div>
        ) : doctors.map((d) => {
          const sColor = specialtyColors[d.specialty] || "var(--accent-primary)";
          return (
            <div key={d.id} className="glass-card p-6 rounded-3xl transition-all duration-300 relative overflow-hidden group"
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)"; (e.currentTarget as HTMLElement).style.borderColor = `rgba(${parseInt(sColor.slice(1,3),16)},${parseInt(sColor.slice(3,5),16)},${parseInt(sColor.slice(5,7),16)},0.4)`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-color)"; }}>
              
              <div className="absolute top-0 right-0 w-32 h-32 blur-[60px] rounded-full pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity" style={{ background: sColor }} />

              <div className="flex items-start justify-between mb-5 relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${sColor}33, ${sColor}11)`, border: `1px solid ${sColor}55`, color: sColor }}>
                    {d.full_name[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-bold text-lg leading-tight" style={{ color: "var(--text-primary)" }}>Dr. {d.full_name}</div>
                    <div className="text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full mt-2 inline-block shadow-sm" style={{ background: `${sColor}15`, color: sColor, border: `1px solid ${sColor}30` }}>{d.specialty}</div>
                  </div>
                </div>
                <button onClick={() => handleDelete(d.id)} className="w-8 h-8 flex items-center justify-center rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-transparent hover:border-red-500/30 transition-all">✕</button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5 relative z-10">
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-[10px] text-slate-400 uppercase font-medium mb-1">Experience</div>
                  <div className="font-semibold text-sm">{d.experience_years} Years</div>
                </div>
                <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                  <div className="text-[10px] text-slate-400 uppercase font-medium mb-1">Consultation</div>
                  <div className="font-semibold text-sm text-cyan-400">${((d.consultation_fee || 0) / 100).toFixed(2)}</div>
                </div>
              </div>

              <div className="flex flex-col gap-2 text-sm relative z-10 mb-5" style={{ color: "var(--text-secondary)" }}>
                <div className="flex items-center gap-2"><span className="opacity-70">📞</span> {d.phone || "Comm-link N/A"}</div>
                {d.available_days && <div className="flex items-center gap-2"><span className="opacity-70">📅</span> {d.available_days}</div>}
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-white/10 relative z-10">
                <div className="flex gap-1.5 drop-shadow-md">
                  {[1, 2, 3, 4, 5].map(s => (
                    <span key={s} className="text-sm" style={{ color: s <= (d.rating || 0) ? "#fbbf24" : "rgba(255,255,255,0.1)", textShadow: s <= (d.rating || 0) ? "0 0 10px rgba(251,191,36,0.5)" : "none" }}>★</span>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_8px_#4ade80]" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-green-400">Deployed</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,10,20,0.8)", backdropFilter: "blur(16px)" }}>
          <div className="glass-card p-8 rounded-3xl w-full max-w-lg border border-cyan-500/30 shadow-[0_0_50px_rgba(0,212,255,0.15)] animate-fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-white">Initialize New Specialist</h3>
                <p className="text-xs mt-1 text-slate-400">Configure parameters for the new doctor</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition">✕</button>
            </div>
            
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium block mb-2 text-slate-400">Full Designation *</label>
                  <input className="input-field" placeholder="Sarah Connor" value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} />
                </div>
                <div>
                  <label className="text-xs font-medium block mb-2 text-slate-400">License Code *</label>
                  <input className="input-field font-mono text-xs uppercase" placeholder="MED-XXX-123" value={form.license_number} onChange={e => setForm({ ...form, license_number: e.target.value })} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium block mb-2 text-slate-400">Primary Specialty</label>
                  <select className="input-field cursor-pointer font-medium" value={form.specialty} onChange={e => setForm({ ...form, specialty: e.target.value })}>
                    {Object.keys(specialtyColors).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-2 text-slate-400">Base User ID *</label>
                  <input className="input-field font-mono" type="number" placeholder="Sys ID" value={form.user_id || ""} onChange={e => setForm({ ...form, user_id: Number(e.target.value) })} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium block mb-2 text-slate-400">Experience (Yrs)</label>
                  <input className="input-field text-center font-mono" type="number" value={form.experience_years} onChange={e => setForm({ ...form, experience_years: Number(e.target.value) })} />
                </div>
                <div className="col-span-2">
                  <label className="text-xs font-medium block mb-2 text-slate-400">Comm-Link (Phone)</label>
                  <input className="input-field" placeholder="Direct line vector" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
              <button className="btn-ghost flex-1 py-3 text-sm" onClick={() => setShowModal(false)}>Abort</button>
              <button className="btn-primary flex-1 py-3 text-sm font-bold shadow-[0_0_20px_rgba(0,212,255,0.4)]" onClick={handleSave} disabled={saving}>
                {saving ? "Deploying..." : "Execute & Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
