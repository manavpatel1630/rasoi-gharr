import { useState } from 'react';
import { Save, Server } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { API_CONFIG } from '../../utils/apiConfig';

export default function AdminProfile() {
  const { adminUser, updateAdminProfile } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: adminUser?.name || 'Meera Patel',
    role: adminUser?.role || 'Head Culinary Director',
    email: adminUser?.email || 'admin@rasoighar.in',
    phone: adminUser?.phone || '+91 98250 00108',
    studio: adminUser?.studio || 'Ahmedabad Culinary Studio',
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateAdminProfile(form);
    showToast('Admin profile updated');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <AdminPageHeader
        title="Admin Profile & Settings"
        subtitle="Configure studio operator profile and review backend API readiness."
      />

      <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#172B25]/8 space-y-5">
        <div className="flex items-center gap-4 pb-5 border-b border-[#172B25]/8">
          <div className="w-16 h-16 rounded-full bg-[#172B25] text-[#D2A34A] font-serif text-2xl flex items-center justify-center">
            {form.name.charAt(0)}
          </div>
          <div>
            <p className="font-serif text-2xl text-[#172B25]">{form.name}</p>
            <p className="text-xs text-[#7F9676]">{form.role} · {form.studio}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Full Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Role</label>
            <input type="text" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">Studio Phone</label>
            <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
          </div>
        </div>

        <button type="submit" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors">
          <Save className="w-4 h-4" /> Save Profile
        </button>
      </form>

      <div className="bg-[#172B25] text-[#F5F0E6] rounded-2xl p-6 rg-grain">
        <div className="flex items-center gap-2.5 text-[#D2A34A] mb-2">
          <Server className="w-5 h-5" />
          <h3 className="font-serif text-xl">Backend Integration Blueprint</h3>
        </div>
        <p className="text-xs text-[#E8EEE5]/80 leading-relaxed mb-3">
          Currently running in <strong className="text-[#D2A34A]">{API_CONFIG.mode}</strong> mode with localStorage persistence. Swap `API_CONFIG.mode` to `live` in `src/utils/apiConfig.js` when connecting your Node.js, Express.js & MySQL API at <code className="text-[#D2A34A]">{API_CONFIG.baseUrl}</code>.
        </p>
      </div>
    </div>
  );
}
