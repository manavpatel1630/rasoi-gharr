import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';
import { formatPrice, slugify, getLocalized } from '../../utils/formatters';

export default function ManageProducts() {
  const { products, upsertProduct, deleteProduct } = useData();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: '', category: 'Whole Spices', price: 390, weight: '250 g', stock: 30, origin: 'Kerala' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    upsertProduct({
      id: `prod-${Date.now()}`,
      slug: slugify(form.name),
      name: { en: form.name.trim(), hi: form.name.trim(), gu: form.name.trim() },
      category: form.category,
      price: Number(form.price) || 350,
      mrp: Math.round((Number(form.price) || 350) * 1.18),
      weight: form.weight,
      stock: Number(form.stock) || 20,
      rating: 4.9,
      reviewCount: 1,
      origin: form.origin,
      image: '/images/spices.jpg',
      badge: 'New Batch',
      description: { en: 'Small-batch single-origin Indian pantry staple.', hi: '', gu: '' },
      highlights: ['Single-origin harvest', 'Zero artificial additives'],
    });
    setForm({ name: '', category: 'Whole Spices', price: 390, weight: '250 g', stock: 30, origin: 'Kerala' });
    showToast('Grocery product added to shop');
  };

  return (
    <div>
      <AdminPageHeader
        title="Manage Grocery Products"
        subtitle="Control pantry inventory, pricing, origins, and stock levels."
      />

      <form onSubmit={handleAdd} className="bg-white rounded-2xl p-5 border border-[#172B25]/8 mb-6 grid grid-cols-1 sm:grid-cols-6 gap-3">
        <input type="text" placeholder="Product Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm sm:col-span-2" />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm">
          <option>Whole Spices</option><option>Premium Spices</option><option>Oils & Ghee</option><option>Flours & Grains</option><option>Fresh Produce</option>
        </select>
        <input type="number" placeholder="Price (₹)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
        <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="px-3 py-2 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm" />
        <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] py-2">
          <Plus className="w-4 h-4" /> Add SKU
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-[#172B25]/8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F3F5F1] text-[11px] uppercase tracking-wider text-[#525A52]">
            <tr>
              <th className="text-left px-5 py-3">Product</th>
              <th className="text-left px-5 py-3">Category</th>
              <th className="text-left px-5 py-3">Origin</th>
              <th className="text-left px-5 py-3">Price</th>
              <th className="text-left px-5 py-3">Stock</th>
              <th className="text-right px-5 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#172B25]/6">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-[#F3F5F1]/60">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div>
                      <p className="font-semibold text-[#172B25]">{getLocalized(p.name, 'en')}</p>
                      <p className="text-xs text-[#7F9676]">{p.weight}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-[#525A52]">{p.category}</td>
                <td className="px-5 py-3 text-[#525A52]">{p.origin}</td>
                <td className="px-5 py-3 font-semibold text-[#172B25]">{formatPrice(p.price)}</td>
                <td className="px-5 py-3">
                  <StatusBadge status={p.stock > 0 ? 'In Stock' : 'Out of Stock'} />
                  <span className="ml-2 text-xs text-[#7F9676]">{p.stock} qty</span>
                </td>
                <td className="px-5 py-3 text-right">
                  <button onClick={() => { deleteProduct(p.id); showToast('Product removed', 'info'); }} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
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
