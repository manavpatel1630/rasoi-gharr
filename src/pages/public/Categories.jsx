import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { PageTransition, SectionHeader, ScrollReveal } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import { getLocalized } from '../../utils/formatters';

export default function Categories() {
  const { categories } = useData();
  const { lang } = useLanguage();

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-16 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Regional Atlas"
            title="Culinary Categories"
            subtitle="Journey from Kathiyawadi farsan to royal Punjabi handis, fermented coastal tiffins, and aromatic festive thalis."
            dark
          />
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {categories.map((cat, idx) => (
            <ScrollReveal key={cat.id} delay={idx * 0.05}>
              <Link
                to={`/recipes?category=${cat.slug}`}
                className="group block rounded-3xl overflow-hidden bg-white border border-[#172B25]/8 hover:border-[#D2A34A]/60 transition-all h-full flex flex-col shadow-xs"
              >
                <div className="relative overflow-hidden">
                  <ImageWithFallback
                    src={cat.image}
                    alt={getLocalized(cat.name, lang)}
                    aspect="aspect-[4/3]"
                    imgClassName="group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#172B25]/90 text-[#D2A34A] text-[11px] font-semibold">
                    {cat.recipeCount} recipes
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#7F9676] font-semibold">
                    {cat.region}
                  </p>
                  <h3 className="font-serif text-2xl text-[#172B25] mt-1.5 group-hover:text-[#B18432] transition-colors">
                    {getLocalized(cat.name, lang)}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#525A52] leading-relaxed flex-1">
                    {getLocalized(cat.description, lang)}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B25] group-hover:text-[#B18432]">
                    Explore dishes <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
