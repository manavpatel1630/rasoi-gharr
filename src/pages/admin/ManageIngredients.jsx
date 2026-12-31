import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';

export default function ManageIngredients() {
  const { ingredients, upsertIngredient, deleteIngredient } = useData();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', hi: '', gu: '', category: 'Spices', unit: 'tsp' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    upsertIngredient({
      id: `ing-m-${Date.now()}`,
      name: form.name.trim(),
      hi: form.hi.trim() || form.name.trim(),
      gu: form.gu.trim() || form.name.trim(),
      category: form.category,
      unit: form.unit,
      usedIn: 0,
      inStock: true,
    });
    setForm({ name: '', hi: '', gu: '', category: 'Spices', unit: 'tsp' });
    showToast('Ingredient added to master glossary');
  };

  return (
    <div>
      <AdminPageHeader
        title="Manage Ingredients"
        subtitle="Centralized multilingual ingredient glossary referenced by recipes and smart pantry matching."
      />

      <form onSubmit={handleAdd} className="bg-white rounded-2xl p-5 border border-[#172B25]/8 mb-6 grid grid-cols-1 sm:grid-cols-6 gap-3">
        <input type="text" placeholder="Ingredient (EN) *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm sm:col-span-2" />
        <input type="text" placeholder="हिन्दी" value={form.hi} onChange={(e) => setForm({ ...form, hi: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
        <input type="text" placeholder="ગુજરાતી" value={form.gu} onChange={(e) => setForm({ ...form, gu: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm">
          <option>Spices</option><option>Flours</option><option>Grains</option><option>Dairy</option><option>Produce</option><option>Oils & Ghee</option>
        </select>
        <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors py-2">
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-[#172B25]/8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F3F5F1] text-[11px] uppercase tracking-wider text-[#525A52]">
            <tr>
              <th className="text-left px-5 py-3">English</th>
              <th className="text-left px-5 py-3">Hindi</th>
              <th className="text-left px-5 py-3">Gujarati</th>
              <th className="text-left px-5 py-3">Category</th>
              <th className="text-left px-5 py-3">Used In</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-right px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#172B25]/6">
            {ingredients.map((item) => (
              <tr key={item.id} className="hover:bg-[#F3F5F1]/60">
                <td className="px-5 py-3 font-semibold text-[#172B25]">{item.name}</td>
                <td className="px-5 py-3 text-[#525A52]">{item.hi}</td>
                <td className="px-5 py-3 text-[#525A52]">{item.gu}</td>
                <td className="px-5 py-3 text-[#525A52]">{item.category}</td>
                <td className="px-5 py-3 text-[#525A52]">{item.usedIn} dishes</td>
                <td className="px-5 py-3">
                  <button onClick={() => upsertIngredient({ ...item, inStock: !item.inStock })}>
                    <StatusBadge status={item.inStock ? 'In Stock' : 'Out of Stock'} />
                  </button>
                </td>
                <td className="px-5 py-3 text-right">
                  <button onClick={() => { deleteIngredient(item.id); showToast('Ingredient removed', 'info'); }} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
