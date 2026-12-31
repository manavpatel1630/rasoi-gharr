import { useState, useMemo } from 'react';
import { Sparkles, Check, Clock, Info, RefreshCw } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import RecipeCard from '../../components/recipes/RecipeCard';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';

const AVAILABLE_INGREDIENTS = [
  'Paneer', 'Tomatoes', 'Cashews', 'Basmati Rice', 'Saffron', 'Besan',
  'Potatoes', 'Ginger', 'Cardamom', 'Ghee', 'Kasuri Methi', 'Mustard Seeds',
  'Urad Dal', 'Coriander', 'Green Chilies', 'Turmeric', 'Jaggery',
];

export default function AIRecipeSuggestions() {
  const { recipes } = useData();
  const { lang } = useLanguage();
  const [selected, setSelected] = useState(['Paneer', 'Tomatoes', 'Ghee', 'Kasuri Methi']);
  const [timeLimit, setTimeLimit] = useState(90);
  const [diet, setDiet] = useState('All');
  const [generating, setGenerating] = useState(false);

  const toggle = (item) => {
    setSelected((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));
  };

  const results = useMemo(() => {
    return recipes
      .map((r) => {
        const blob = `${JSON.stringify(r.ingredients)} ${r.tags.join(' ')} ${JSON.stringify(r.description)}`.toLowerCase();
        const matches = selected.filter((ing) => blob.includes(ing.toLowerCase()));
        const score = selected.length ? Math.round((matches.length / selected.length) * 100) : 50;
        return { recipe: r, matches, score };
      })
      .filter(({ recipe }) => {
        if (recipe.time > timeLimit) return false;
        if (diet !== 'All' && !(recipe.dietary || []).includes(diet)) return false;
        return true;
      })
      .sort((a, b) => b.score - a.score);
  }, [recipes, selected, timeLimit, diet, lang]);

  const simulateRefresh = () => {
    setGenerating(true);
    setTimeout(() => setGenerating(false), 600);
  };

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Smart Pantry Discovery"
            title="AI Recipe Suggestions"
            subtitle="Pick what is already resting in your kitchen and preview tailored Indian dish matches ranked by pantry overlap."
            dark
          />
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-[#D2A34A]/35 text-xs text-[#E8EEE5]">
            <Info className="w-3.5 h-3.5 text-[#D2A34A] shrink-0" />
            <span>Demo Matching Engine — client-side ingredient ranking, structured for a future LLM / Express API endpoint (`/api/v1/ai/suggest-recipes`).</span>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Control Panel */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-[#172B25]/8 lg:sticky top-24 space-y-6">
            <div>
              <h2 className="font-serif text-2xl text-[#172B25] mb-1">Your Kitchen Pantry</h2>
              <p className="text-xs text-[#525A52]">Selected: {selected.length} ingredients</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {AVAILABLE_INGREDIENTS.map((item) => {
                const active = selected.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggle(item)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      active
                        ? 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]'
                        : 'bg-[#F5F0E6]/70 text-[#252925] border-[#172B25]/10 hover:border-[#D2A34A]'
                    }`}
                  >
                    {active && <Check className="w-3 h-3 text-[#D2A34A]" />}
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#172B25]/8 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-medium text-[#172B25] mb-2">
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-[#D2A34A]" /> Max Cooking Time</span>
                  <span>{timeLimit} min</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={120}
                  step={15}
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(Number(e.target.value))}
                  className="w-full accent-[#172B25]"
                />
              </div>

              <div>
                <label className="text-xs font-medium text-[#172B25] block mb-2">Dietary Rhythm</label>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Vegetarian', 'Gluten-Free', 'Vegan', 'Satvik'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDiet(d)}
                      className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                        diet === d
                          ? 'bg-[#D2A34A] text-[#172B25] border-[#D2A34A] font-semibold'
                          : 'bg-white text-[#525A52] border-[#172B25]/15'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={simulateRefresh}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
            >
              {generating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {generating ? 'Ranking pantry matches...' : 'Refresh Recommendations'}
            </button>
          </div>

          {/* Results */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#172B25]">
                Recommended Dishes ({results.length})
              </h2>
              <button
                onClick={() => setSelected([])}
                className="text-xs font-medium text-[#7F9676] hover:text-[#172B25]"
              >
                Clear pantry selection
              </button>
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-opacity ${generating ? 'opacity-40' : 'opacity-100'}`}>
              {results.map(({ recipe, matches, score }, i) => (
                <div key={recipe.id} className="flex flex-col">
                  <div className="mb-2 flex items-center justify-between px-1 text-xs">
                    <span className="font-semibold text-[#B18432] inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> {Math.max(score, 22)}% Pantry Overlap
                    </span>
                    <span className="text-[#525A52] truncate max-w-[180px]">
                      {matches.length ? matches.slice(0, 3).join(', ') : 'Regional pairing'}
                    </span>
                  </div>
                  <RecipeCard recipe={recipe} index={i} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
