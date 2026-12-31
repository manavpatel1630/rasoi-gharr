import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useData } from '../../context/DataContext';
import ProductCard from '../../components/shop/ProductCard';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';

export default function GroceryShop() {
  const { products } = useData();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('featured');

  const cats = ['All', ...new Set(products.map((p) => p.category))];

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        if (category !== 'All' && p.category !== category) return false;
        if (query.trim()) {
          const q = query.toLowerCase();
          return JSON.stringify(p.name).toLowerCase().includes(q) || p.origin.toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === 'low') return a.price - b.price;
        if (sort === 'high') return b.price - a.price;
        if (sort === 'rating') return b.rating - a.rating;
        return 0;
      });
  }, [products, category, query, sort]);

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Single-Origin Provisions"
            title="The Pantry Shop"
            subtitle="Thoughtfully sourced Indian whole spices, A2 bilona ghee, stone-ground flours, and fresh seasonal produce."
            dark
          />
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#A5B99C] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search saffron, ghee, basmati, origin..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white text-[#172B25] text-sm focus:outline-none focus:ring-2 focus:ring-[#D2A34A]"
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  category === c
                    ? 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]'
                    : 'bg-white text-[#172B25] border-[#172B25]/15 hover:border-[#D2A34A]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3.5 py-2 rounded-full bg-white border border-[#172B25]/15 text-xs font-medium text-[#172B25]"
          >
            <option value="featured">Curated Order</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
