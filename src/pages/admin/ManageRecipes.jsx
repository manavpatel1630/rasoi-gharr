import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';
import { getLocalized } from '../../utils/formatters';

export default function ManageRecipes() {
  const { recipes, deleteRecipe } = useData();
  const { showToast } = useToast();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');

  const filtered = recipes.filter((r) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return JSON.stringify(r.title).toLowerCase().includes(q) || r.region.toLowerCase().includes(q) || r.category.toLowerCase().includes(q);
  });

  return (
    <div>
      <AdminPageHeader
        title="Manage Recipes"
        subtitle="Edit, publish, or remove multilingual recipes synced live with the public catalog."
        action={
          <Link
            to="/admin/recipes/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Recipe
          </Link>
        }
      />

      <div className="bg-white rounded-2xl border border-[#172B25]/8 overflow-hidden">
        <div className="p-4 border-b border-[#172B25]/8">
          <div className="relative max-w-xs">
            <Search className="w-4 h-4 text-[#7F9676] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes..."
              className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F3F5F1] text-[11px] uppercase tracking-wider text-[#525A52]">
              <tr>
                <th className="text-left px-5 py-3">Recipe</th>
                <th className="text-left px-5 py-3">Category</th>
                <th className="text-left px-5 py-3">Region</th>
                <th className="text-left px-5 py-3">Time</th>
                <th className="text-left px-5 py-3">Difficulty</th>
                <th className="text-left px-5 py-3">Rating</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#172B25]/6">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-[#F3F5F1]/60">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={r.image} alt="" className="w-11 h-11 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="font-semibold text-[#172B25] truncate max-w-[200px]">{getLocalized(r.title, 'en')}</p>
                        <p className="text-xs text-[#7F9676] truncate max-w-[200px]">{r.title.hi} · {r.title.gu}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 capitalize text-[#525A52]">{r.category}</td>
                  <td className="px-5 py-3.5 text-[#525A52]">{r.region}</td>
                  <td className="px-5 py-3.5 text-[#525A52]">{r.time} min</td>
                  <td className="px-5 py-3.5"><StatusBadge status={r.difficulty} /></td>
                  <td className="px-5 py-3.5 font-semibold text-[#B18432]">★ {r.rating}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        to={`/recipes/${r.slug}`}
                        className="p-2 rounded-lg text-[#525A52] hover:bg-[#E8EEE5]"
                        title="Preview"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Link>
                      <Link
                        to={`/admin/recipes/edit/${r.id}`}
                        className="p-2 rounded-lg text-[#172B25] hover:bg-[#E8EEE5]"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => {
                          deleteRecipe(r.id);
                          showToast(`Deleted "${getLocalized(r.title, 'en')}"`, 'info');
                        }}
                        className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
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
