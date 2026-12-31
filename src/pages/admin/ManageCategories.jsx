import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { slugify } from '../../utils/formatters';

export default function ManageCategories() {
  const { categories, upsertCategory, deleteCategory } = useData();
  const { showToast } = useToast();
  const [form, setForm] = useState({ nameEn: '', nameHi: '', nameGu: '', region: 'Pan-India', description: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.nameEn.trim()) {
      showToast('English category name is required', 'error');
      return;
    }
    const slug = slugify(form.nameEn);
    upsertCategory({
      id: slug,
      slug,
      name: { en: form.nameEn, hi: form.nameHi || form.nameEn, gu: form.nameGu || form.nameEn },
      description: { en: form.description || 'Curated regional dishes.', hi: form.description, gu: form.description },
      region: form.region,
      image: '/images/regional-thali.jpg',
      recipeCount: 0,
      featured: true,
    });
    setForm({ nameEn: '', nameHi: '', nameGu: '', region: 'Pan-India', description: '' });
    showToast('Category added to Rasoi Ghar');
  };

  return (
    <div>
      <AdminPageHeader
        title="Manage Categories"
        subtitle="Create and organize multilingual culinary collections shown across the public site."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleAdd} className="lg:col-span-4 bg-white rounded-2xl p-6 border border-[#172B25]/8 space-y-4">
          <h2 className="font-serif text-xl text-[#172B25]">Add Category</h2>
          <input
            type="text"
            placeholder="Name (English) *"
            value={form.nameEn}
            onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
          />
          <input
            type="text"
            placeholder="Name (हिन्दी)"
            value={form.nameHi}
            onChange={(e) => setForm({ ...form, nameHi: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
          />
          <input
            type="text"
            placeholder="Name (ગુજરાતી)"
            value={form.nameGu}
            onChange={(e) => setForm({ ...form, nameGu: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
          />
          <input
            type="text"
            placeholder="Region (e.g. West India)"
            value={form.region}
            onChange={(e) => setForm({ ...form, region: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
          />
          <textarea
            rows={2}
            placeholder="Short editorial description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Plus className="w-4 h-4" /> Save Category
          </button>
        </form>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-2xl p-4 border border-[#172B25]/8 flex gap-4 items-center">
              <img src={cat.image} alt={cat.name.en} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-serif text-lg text-[#172B25] truncate">{cat.name.en}</p>
                <p className="text-xs text-[#7F9676] truncate">{cat.name.hi} · {cat.name.gu}</p>
                <p className="text-[11px] text-[#525A52] mt-0.5">{cat.region} · {cat.recipeCount} recipes</p>
              </div>
              <button
                onClick={() => {
                  deleteCategory(cat.id);
                  showToast(`Deleted category "${cat.name.en}"`, 'info');
                }}
                className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                aria-label="Delete category"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
