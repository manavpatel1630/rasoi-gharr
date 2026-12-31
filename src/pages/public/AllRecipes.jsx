import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, UtensilsCrossed } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import RecipeCard from '../../components/recipes/RecipeCard';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';
import { EmptyState } from '../../components/common/Badges';
import { getLocalized } from '../../utils/formatters';

export default function AllRecipes() {
  const { recipes, categories } = useData();
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [difficulty, setDifficulty] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [maxTime, setMaxTime] = useState(120);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setCategory(paramCat);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return recipes
      .filter((r) => {
        if (category !== 'all' && r.category !== category) return false;
        if (difficulty !== 'all' && r.difficulty !== difficulty) return false;
        if (r.time > maxTime) return false;
        if (query.trim()) {
          const q = query.toLowerCase();
          const titleStr = JSON.stringify(r.title).toLowerCase();
          const descStr = JSON.stringify(r.description).toLowerCase();
          const tagsStr = (r.tags || []).join(' ').toLowerCase();
          return titleStr.includes(q) || descStr.includes(q) || tagsStr.includes(q) || r.region.toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'fastest') return a.time - b.time;
        if (sortBy === 'az') return getLocalized(a.title, lang).localeCompare(getLocalized(b.title, lang));
        return b.reviewCount - a.reviewCount;
      });
  }, [recipes, category, difficulty, maxTime, query, sortBy, lang]);

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setDifficulty('all');
    setMaxTime(120);
    setSortBy('popular');
    setSearchParams({});
  };

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Culinary Archive"
            title="All Recipes"
            subtitle="Explore heirloom curries, farsan, coastal tiffins, royal biryanis, and festive sweets — crafted in English, Hindi, and Gujarati."
            dark
          />
          <div className="relative max-w-xl">
            <Search className="w-5 h-5 text-[#A5B99C] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('nav.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white text-[#172B25] text-sm focus:outline-none focus:ring-2 focus:ring-[#D2A34A]"
            />
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6">
            <button
              onClick={() => setCategory('all')}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                category === 'all'
                  ? 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]'
                  : 'bg-white text-[#172B25] border-[#172B25]/15 hover:border-[#D2A34A]'
              }`}
            >
              {t('common.all')} ({recipes.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.slug)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  category === cat.slug
                    ? 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]'
                    : 'bg-white text-[#172B25] border-[#172B25]/15 hover:border-[#D2A34A]'
                }`}
              >
                {getLocalized(cat.name, lang)}
              </button>
            ))}
          </div>

          {/* Filter & Sort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#172B25]/8 mb-10">
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#7F9676]">
                <SlidersHorizontal className="w-3.5 h-3.5" /> {t('common.filterBy')}
              </span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-[#F5F0E6] border border-[#172B25]/10 text-xs font-medium text-[#172B25] focus:outline-none focus:border-[#D2A34A]"
              >
                <option value="all">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              <select
                value={maxTime}
                onChange={(e) => setMaxTime(Number(e.target.value))}
                className="px-3 py-1.5 rounded-lg bg-[#F5F0E6] border border-[#172B25]/10 text-xs font-medium text-[#172B25] focus:outline-none focus:border-[#D2A34A]"
              >
                <option value={120}>Any Duration</option>
                <option value={30}>Under 30 min</option>
                <option value={45}>Under 45 min</option>
                <option value={60}>Under 60 min</option>
              </select>
              {(category !== 'all' || difficulty !== 'all' || maxTime !== 120 || query) && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-700 hover:underline"
                >
                  <X className="w-3.5 h-3.5" /> {t('common.clearFilters')}
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#525A52]">
                Showing <strong className="text-[#172B25]">{filtered.length}</strong> recipes
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-1.5 rounded-lg bg-[#F5F0E6] border border-[#172B25]/10 text-xs font-medium text-[#172B25] focus:outline-none focus:border-[#D2A34A]"
              >
                <option value="popular">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="fastest">Quickest First</option>
                <option value="az">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filtered.map((recipe, idx) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={idx} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={UtensilsCrossed}
              title="No matching recipes found"
              description="Try loosening your cooking time or difficulty filter, or explore our complete heritage archive."
              action={
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
                >
                  {t('common.clearFilters')}
                </button>
              }
            />
          )}
        </div>
      </section>
    </PageTransition>
  );
}
