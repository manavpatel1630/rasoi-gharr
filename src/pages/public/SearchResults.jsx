import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useData } from '../../context/DataContext';
import RecipeCard from '../../components/recipes/RecipeCard';
import ProductCard from '../../components/shop/ProductCard';
import { PageTransition } from '../../components/common/UIComponents';
import { EmptyState } from '../../components/common/Badges';

export default function SearchResults() {
  const { recipes, products } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const activeQuery = (searchParams.get('q') || '').toLowerCase().trim();

  const matchedRecipes = useMemo(() => {
    if (!activeQuery) return recipes;
    return recipes.filter(
      (r) =>
        JSON.stringify(r.title).toLowerCase().includes(activeQuery) ||
        JSON.stringify(r.description).toLowerCase().includes(activeQuery) ||
        JSON.stringify(r.ingredients).toLowerCase().includes(activeQuery) ||
        (r.tags || []).some((t) => t.toLowerCase().includes(activeQuery)) ||
        r.region.toLowerCase().includes(activeQuery)
    );
  }, [recipes, activeQuery]);

  const matchedProducts = useMemo(() => {
    if (!activeQuery) return products.slice(0, 4);
    return products.filter(
      (p) =>
        JSON.stringify(p.name).toLowerCase().includes(activeQuery) ||
        JSON.stringify(p.description).toLowerCase().includes(activeQuery) ||
        p.category.toLowerCase().includes(activeQuery) ||
        p.origin.toLowerCase().includes(activeQuery)
    );
  }, [products, activeQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-14 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D2A34A] font-semibold mb-2">
            Universal Search
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl mb-6">
            {activeQuery ? `Results for “${searchParams.get('q')}”` : 'Search Rasoi Ghar'}
          </h1>
          <form onSubmit={handleSubmit} className="max-w-2xl flex gap-2.5">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#7F9676] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search recipes, ingredients, regions, or spices..."
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white text-[#172B25] text-sm focus:outline-none focus:ring-2 focus:ring-[#D2A34A]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 rounded-full bg-[#D2A34A] text-[#172B25] text-sm font-semibold hover:bg-[#E5C17A] transition-colors"
            >
              Search
            </button>
          </form>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#A5B99C]">
            <span>Popular:</span>
            {['Paneer', 'Dhokla', 'Saffron', 'Biryani', 'Ghee', 'Chai'].map((term) => (
              <button
                key={term}
                onClick={() => {
                  setQuery(term);
                  setSearchParams({ q: term });
                }}
                className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#172B25] mb-6">
            Recipes ({matchedRecipes.length})
          </h2>
          {matchedRecipes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchedRecipes.map((r, i) => (
                <RecipeCard key={r.id} recipe={r} index={i} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Search}
              title="No recipes matched your search"
              description="Try searching by ingredient such as paneer, saffron, besan, or browse all dishes."
              action={
                <Link to="/recipes" className="px-5 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm">
                  Browse All Recipes
                </Link>
              }
            />
          )}
        </div>

        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#172B25] mb-6">
            Pantry & Ingredients ({matchedProducts.length})
          </h2>
          {matchedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {matchedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#525A52]">No pantry staples matched “{searchParams.get('q')}”.</p>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
