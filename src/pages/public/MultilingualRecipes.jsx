import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Languages, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import { getLocalized } from '../../utils/formatters';

export default function MultilingualRecipes() {
  const { lang, setLang, languages } = useLanguage();
  const { recipes } = useData();
  const [compareId, setCompareId] = useState(recipes[0]?.id);
  const selectedRecipe = recipes.find((r) => r.id === compareId) || recipes[0];

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Three Scripts, One Kitchen"
            title="Multilingual Recipes"
            subtitle="Read and cook authentic Indian dishes seamlessly in English, हिन्दी, and ગુજરાતી — designed for multi-generational households."
            dark
          />
          <div className="flex flex-wrap gap-3">
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border transition-all ${
                  lang === l.code
                    ? 'bg-[#D2A34A] text-[#172B25] border-[#D2A34A] font-semibold'
                    : 'bg-white/5 text-[#F5F0E6] border-white/20 hover:border-[#D2A34A]'
                }`}
              >
                <Languages className="w-4 h-4" />
                <span>{l.nativeLabel}</span>
                <span className="text-xs opacity-75">({l.label})</span>
                {lang === l.code && <CheckCircle2 className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Live side-by-side translation preview */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#172B25]/8 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#B18432] font-semibold">
                Side-by-Side Translation Preview
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#172B25] mt-1">
                {getLocalized(selectedRecipe.title, lang)}
              </h2>
            </div>
            <select
              value={compareId}
              onChange={(e) => setCompareId(e.target.value)}
              className="px-4 py-2 rounded-full bg-[#F5F0E6] border border-[#172B25]/15 text-sm font-medium text-[#172B25] focus:outline-none focus:border-[#D2A34A]"
            >
              {recipes.map((r) => (
                <option key={r.id} value={r.id}>
                  {getLocalized(r.title, 'en')}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { code: 'en', heading: 'English' },
              { code: 'hi', heading: 'हिन्दी (Hindi)' },
              { code: 'gu', heading: 'ગુજરાતી (Gujarati)' },
            ].map((col) => (
              <div
                key={col.code}
                className={`p-5 rounded-2xl border transition-all ${
                  lang === col.code
                    ? 'bg-[#E8EEE5] border-[#172B25]/40'
                    : 'bg-[#F5F0E6]/60 border-[#172B25]/8'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#172B25]">
                    {col.heading}
                  </span>
                  <button
                    onClick={() => setLang(col.code)}
                    className="text-[11px] font-medium text-[#B18432] hover:underline"
                  >
                    {lang === col.code ? 'Active' : 'Switch'}
                  </button>
                </div>
                <h3 className="font-serif text-xl text-[#172B25] mb-2">
                  {getLocalized(selectedRecipe.title, col.code)}
                </h3>
                <p className="text-sm text-[#525A52] leading-relaxed mb-4">
                  {getLocalized(selectedRecipe.description, col.code)}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] mb-1.5">
                  First Step Preview
                </p>
                <p className="text-xs text-[#252925] leading-relaxed">
                  {selectedRecipe.steps?.[col.code]?.[0] || selectedRecipe.steps?.en?.[0]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <Link
              to={`/recipes/${selectedRecipe.slug}`}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
            >
              Open Full Recipe <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* All multilingual recipe cards */}
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#172B25] mb-6">
            Complete Tri-Lingual Library
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recipes.map((r) => (
              <Link
                key={r.id}
                to={`/recipes/${r.slug}`}
                className="group bg-white rounded-2xl overflow-hidden border border-[#172B25]/8 hover:border-[#D2A34A] transition-all flex flex-col"
              >
                <ImageWithFallback
                  src={r.image}
                  alt={getLocalized(r.title, lang)}
                  aspect="aspect-[16/10]"
                  imgClassName="group-hover:scale-105"
                />
                <div className="p-5 space-y-2">
                  <p className="font-serif text-xl text-[#172B25] group-hover:text-[#B18432] transition-colors">
                    {r.title.en}
                  </p>
                  <p className="text-sm text-[#525A52]">हिं: {r.title.hi}</p>
                  <p className="text-sm text-[#7F9676]">ગુ: {r.title.gu}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
