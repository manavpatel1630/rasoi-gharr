import { useState } from 'react';
import { RotateCcw, Save } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';

const EDITABLE_KEYS = [
  { path: 'hero.headline', label: 'Hero Headline' },
  { path: 'hero.subtitle', label: 'Hero Subtitle' },
  { path: 'sections.categoriesTitle', label: 'Categories Section Title' },
  { path: 'sections.trendingTitle', label: 'Trending Section Title' },
  { path: 'sections.aiTitle', label: 'AI Discovery Title' },
  { path: 'sections.groceryTitle', label: 'Grocery Section Title' },
  { path: 'brand.tagline', label: 'Brand Tagline' },
];

export default function ManageLanguages() {
  const { dictionary, updateTranslation, resetTranslations, languages } = useLanguage();
  const { showToast } = useToast();
  const [activeLocale, setActiveLocale] = useState('en');

  const getVal = (locale, path) => {
    const keys = path.split('.');
    let cur = dictionary[locale];
    for (const k of keys) cur = cur?.[k];
    return typeof cur === 'string' ? cur : '';
  };

  return (
    <div>
      <AdminPageHeader
        title="Languages & Translations"
        subtitle="Edit UI copy live across English, हिन्दी, and ગુજરાતી. Updates reflect instantly on the storefront."
        action={
          <button
            onClick={() => {
              resetTranslations();
              showToast('Restored default translations', 'info');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#172B25]/20 text-xs font-semibold text-[#172B25] hover:bg-white"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Defaults
          </button>
        }
      />

      <div className="flex flex-wrap gap-2 mb-6">
        {languages.map((l) => (
          <button
            key={l.code}
            onClick={() => setActiveLocale(l.code)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium border transition-colors ${
              activeLocale === l.code
                ? 'bg-[#172B25] text-[#D2A34A] border-[#172B25]'
                : 'bg-white text-[#172B25] border-[#172B25]/15'
            }`}
          >
            {l.nativeLabel} ({l.label})
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#172B25]/8 p-6 space-y-5">
        {EDITABLE_KEYS.map((item) => (
          <div key={item.path} className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pb-4 border-b border-[#172B25]/6 last:border-0 last:pb-0">
            <div className="md:col-span-4">
              <p className="text-sm font-semibold text-[#172B25]">{item.label}</p>
              <p className="text-[11px] font-mono text-[#7F9676]">{item.path}</p>
            </div>
            <div className="md:col-span-8">
              <input
                type="text"
                value={getVal(activeLocale, item.path)}
                onChange={(e) => updateTranslation(activeLocale, item.path, e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F3F5F1] border border-[#172B25]/10 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
          </div>
        ))}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => showToast('Translations persisted locally for live preview')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold"
          >
            <Save className="w-4 h-4" /> Saved Automatically
          </button>
        </div>
      </div>
    </div>
  );
}
