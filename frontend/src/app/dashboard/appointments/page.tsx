"use client";
import { useEffect, useState } from "react";
import { appointmentsApi } from "@/lib/api";

interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  scheduled_at: string;
  status: string;
  appointment_type: string;
  reason?: string;
}

const statusClass: Record<string, string> = {
  pending: "badge badge-pending",
  confirmed: "badge badge-confirmed",
  completed: "badge badge-completed",
  cancelled: "badge badge-cancelled",
  no_show: "badge badge-cancelled",
};

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ patient_id: 0, doctor_id: 0, scheduled_at: "", appointment_type: "in_person", reason: "" });
  const [filter, setFilter] = useState("all");

  const fetchAppointments = () => {
    setLoading(true);
    const params = filter !== "all" ? { status: filter } : {};
    appointmentsApi.list(params)
      .then(r => setAppointments(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchAppointments(); }, [filter]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await appointmentsApi.create(form as Record<string, unknown>);
      setShowModal(false);
      fetchAppointments();
    } catch (err) { console.error(err); }
    setSaving(false);
  };

  const handleCancel = async (id: number) => {
    if (!confirm("Are you certain you wish to terminate this schedule node?")) return;
    await appointmentsApi.cancel(id);
    fetchAppointments();
  };

  const handleStatusChange = async (id: number, status: string) => {
    await appointmentsApi.update(id, { status });
    fetchAppointments();
  };

  return (
    <div className="animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-bold gradient-text">📅 Chrono-Appointments</h2>
          <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>Managing {appointments.length} temporal intersections between staff and patients.</p>
        </div>
        <button className="btn-primary px-6 py-3 text-sm shadow-[0_0_20px_rgba(0,212,255,0.3)] whitespace-nowrap" onClick={() => setShowModal(true)}>+ Initialize Schedule</button>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap overflow-x-auto pb-2">
        {["all", "pending", "confirmed", "completed", "cancelled"].map(f => (
          <button key={f} className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 border ${
            filter === f 
              ? "bg-cyan-500/10 border-cyan-500/40 text-cyan-400 shadow-[0_0_15px_rgba(0,212,255,0.15)]" 
              : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20"
          }`} onClick={() => setFilter(f)}>
            {f === "all" ? "Master View" : f}
          </button>
        ))}
      </div>

      <div className="glass-card rounded-3xl overflow-hidden shadow-2xl border border-white/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr style={{ background: "rgba(0,212,255,0.03)", borderBottom: "1px solid var(--border-color)" }}>
                {["Sync ID", "Patient Link", "Physician", "Temporal Coord (Date)", "Mode", "Objectives", "State", "System Admin"].map(h => (
                  <th key={h} className="px-6 py-5 text-xs font-bold uppercase tracking-widest" style={{ color: "var(--text-secondary)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} className="text-center py-24" style={{ color: "var(--text-secondary)" }}>
                  <div className="animate-pulse-glow text-4xl mb-4">🌀</div>Synchronizing temporal data...
                </td></tr>
              ) : appointments.length === 0 ? (
                <tr><td colSpan={8} className="text-center py-24" style={{ color: "var(--text-secondary)" }}>
                  <div className="text-5xl mb-5 opacity-40">🗓️</div>No temporal intersections detected.
                </td></tr>
              ) : appointments.map((a) => (
                <tr key={a.id} className="transition-all duration-200 hover:bg-white/5" style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td className="px-6 py-5 text-xs font-mono text-slate-500">#{String(a.id).padStart(4, "0")}</td>
                  <td className="px-6 py-5 text-sm font-medium">
                    <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-1 rounded-md text-xs font-mono">P-ID:{a.patient_id}</span>
                  </td>
                  <td className="px-6 py-5 text-sm">
                    <span className="bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-1 rounded-md text-xs font-mono">D-ID:{a.doctor_id}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="text-sm font-medium text-slate-200">{new Date(a.scheduled_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                    <div className="text-xs text-cyan-400 font-mono mt-1">{new Date(a.scheduled_at).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] uppercase font-bold tracking-widest flex items-center gap-2 ${
                      a.appointment_type === 'video' ? 'text-indigo-400' : 'text-slate-300'
                    }`}>
                      {a.appointment_type === 'video' ? '📺' : '🏥'} {a.appointment_type.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-xs text-slate-400 max-w-48 truncate">{a.reason || "General diagnostics"}</td>
                  <td className="px-6 py-5">
                    <div className="relative group/select">
                      <select className="absolute inset-0 opacity-0 cursor-pointer z-10 w-full h-full" value={a.status}
                        onChange={e => handleStatusChange(a.id, e.target.value)}>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <span className={statusClass[a.status] || "badge"}>{a.status} <span className="text-[10px] opacity-50 ml-1">▼</span></span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-xs font-medium px-4 py-2 rounded-xl transition-all border bg-red-500/5 border-red-500/20 text-red-400 hover:bg-red-500/20 hover:border-red-500/50 hover:shadow-[0_0_10px_rgba(239,68,68,0.3)]"
                      onClick={() => handleCancel(a.id)}>Revoke</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,5,15,0.8)", backdropFilter: "blur(12px)" }}>
          <div className="glass-card p-8 rounded-3xl w-full max-w-lg border border-cyan-500/30 shadow-[0_0_50px_rgba(0,212,255,0.15)] animate-fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">Book New Node</h3>
                <p className="text-xs mt-1 text-slate-400">Establish a temporal connection between entities.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition">✕</button>
            </div>
            
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-500/5 p-4 rounded-2xl border border-blue-500/10">
                  <label className="text-[10px] uppercase tracking-wide font-bold block mb-2 text-blue-400">Patient Link ID *</label>
                  <input className="input-field bg-transparent border-blue-500/20 font-mono text-center focus:border-blue-500 focus:shadow-[0_0_0_2px_rgba(59,130,246,0.1)]" type="number" value={form.patient_id || ""} onChange={e => setForm({ ...form, patient_id: Number(e.target.value) })} />
                </div>
                <div className="bg-purple-500/5 p-4 rounded-2xl border border-purple-500/10">
                  <label className="text-[10px] uppercase tracking-wide font-bold block mb-2 text-purple-400">Physician ID *</label>
                  <input className="input-field bg-transparent border-purple-500/20 font-mono text-center focus:border-purple-500 focus:shadow-[0_0_0_2px_rgba(168,85,247,0.1)]" type="number" value={form.doctor_id || ""} onChange={e => setForm({ ...form, doctor_id: Number(e.target.value) })} />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wide font-bold block mb-2 text-cyan-400">Temporal Coordinates (Date & Time) *</label>
                <input className="input-field border-cyan-500/20 focus:border-cyan-500" type="datetime-local" value={form.scheduled_at} onChange={e => setForm({ ...form, scheduled_at: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] uppercase tracking-wide font-bold block mb-2 text-slate-400">Encounter Mode</label>
                  <select className="input-field" value={form.appointment_type} onChange={e => setForm({ ...form, appointment_type: e.target.value })}>
                    <option value="in_person">Physical (In-Person)</option>
                    <option value="video">Holographic/Video</option>
                    <option value="phone">Audio Comm</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-wide font-bold block mb-2 text-slate-400">Diagnostic Reason</label>
                  <input className="input-field" placeholder="Initial scan..." value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8 pt-6 border-t border-white/10">
              <button className="btn-ghost flex-1 py-3.5 text-sm" onClick={() => setShowModal(false)}>Abort Sequence</button>
              <button className="btn-primary flex-1 py-3.5 text-sm font-bold shadow-[0_0_20px_rgba(0,212,255,0.4)]" onClick={handleSave} disabled={saving}>
                {saving ? "Deploying..." : "Finalize Booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
