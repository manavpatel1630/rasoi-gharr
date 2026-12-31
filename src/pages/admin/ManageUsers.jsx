import { useState } from 'react';
import { Search } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';
import { formatDate } from '../../utils/formatters';

export default function ManageUsers() {
  const { users, toggleUserStatus } = useData();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All');

  const filtered = users.filter((u) => {
    if (role !== 'All' && u.role !== role) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.city.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div>
      <AdminPageHeader
        title="Manage Users"
        subtitle="Directory of home cooks and contributing regional chefs."
      />

      <div className="bg-white rounded-2xl border border-[#172B25]/8 overflow-hidden">
        <div className="p-4 border-b border-[#172B25]/8 flex flex-wrap gap-3 justify-between items-center">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#7F9676] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, city..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="px-3 py-2 rounded-lg bg-[#F3F5F1] border border-[#172B25]/10 text-xs font-semibold"
          >
            <option value="All">All Roles</option>
            <option value="Customer">Customer</option>
            <option value="Chef Contributor">Chef Contributor</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F3F5F1] text-[11px] uppercase tracking-wider text-[#525A52]">
              <tr>
                <th className="text-left px-5 py-3">Member</th>
                <th className="text-left px-5 py-3">Role</th>
                <th className="text-left px-5 py-3">Language</th>
                <th className="text-left px-5 py-3">City</th>
                <th className="text-left px-5 py-3">Joined</th>
                <th className="text-left px-5 py-3">Status</th>
                <th className="text-right px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#172B25]/6">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-[#F3F5F1]/60">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-[#172B25]">{u.name}</p>
                    <p className="text-xs text-[#7F9676]">{u.email}</p>
                  </td>
                  <td className="px-5 py-3.5 text-[#525A52]">{u.role}</td>
                  <td className="px-5 py-3.5 uppercase text-xs font-semibold text-[#172B25]">{u.language}</td>
                  <td className="px-5 py-3.5 text-[#525A52]">{u.city}</td>
                  <td className="px-5 py-3.5 text-[#525A52]">{formatDate(u.joined)}</td>
                  <td className="px-5 py-3.5"><StatusBadge status={u.status} /></td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      onClick={() => {
                        toggleUserStatus(u.id);
                        showToast(`Updated status for ${u.name}`, 'info');
                      }}
                      className="text-xs font-semibold text-[#172B25] hover:text-[#B18432] underline"
                    >
                      {u.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
