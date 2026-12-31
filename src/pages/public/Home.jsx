import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Sparkles,
  ArrowRight,
  Languages,
  ShoppingBasket,
  ChefHat,
  Compass,
  Check,
  Mic,
  Quote,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { REGIONAL_SEASONS } from '../../data/mockAdminData';
import { SectionHeader, ScrollReveal, PageTransition } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import RecipeCard from '../../components/recipes/RecipeCard';
import ProductCard from '../../components/shop/ProductCard';
import { RatingStars } from '../../components/common/Badges';
import { getLocalized } from '../../utils/formatters';
import { triggerVegetableDrop } from '../../components/effects/VegetableDropEffect';

const PANTRY_CHIPS = ['Paneer', 'Tomatoes', 'Basmati Rice', 'Besan', 'Saffron', 'Potatoes', 'Cardamom', 'Ghee'];

export default function Home() {
  const { lang, t } = useLanguage();
  const { recipes, categories, products, reviews } = useData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [heroQuery, setHeroQuery] = useState('');
  const [selectedChips, setSelectedChips] = useState(['Paneer', 'Tomatoes', 'Ghee']);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const trendingRecipes = recipes.filter((r) => r.trending).slice(0, 6);
  const featuredProducts = products.slice(0, 4);
  const approvedReviews = reviews.filter((r) => r.status === 'Approved').slice(0, 3);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const q = heroQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/recipes');
  };

  const toggleChip = (chip) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    showToast(t('sections.newsletterSuccess'));
  };

  const aiMatchedRecipes = recipes
    .filter((r) =>
      selectedChips.some((chip) =>
        JSON.stringify(r.ingredients).toLowerCase().includes(chip.toLowerCase()) ||
        r.tags.some((tg) => tg.toLowerCase().includes(chip.toLowerCase()))
      )
    )
    .slice(0, 3);

  const steps = [
    {
      num: '01',
      icon: Compass,
      title: 'Discover Heritage Recipes',
      desc: 'Browse curated dishes across 28 Indian culinary regions with honest ratios and calm editorial photography.',
    },
    {
      num: '02',
      icon: Languages,
      title: 'Cook in Your Language',
      desc: 'Switch effortlessly between English, हिन्दी, and ગુજરાતી so every family member cooks with confidence.',
    },
    {
      num: '03',
      icon: ShoppingBasket,
      title: 'Source Single-Origin Pantry',
      desc: 'Add missing whole spices, stone-ground flours, or A2 bilona ghee directly from any recipe card.',
    },
    {
      num: '04',
      icon: ChefHat,
      title: 'Cook Hands-Free',
      desc: 'Follow structured steps, built-in timers, and our interactive voice cooking assistant preview.',
    },
  ];

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] lg:min-h-[96vh] flex items-center bg-[#0F1D19] overflow-hidden">
        <motion.img
          src="/images/hero-feast.jpg"
          alt="Royal Indian thali and heirloom feast on midnight green marble"
          initial={{ scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F1D19]/92 via-[#172B25]/70 to-[#172B25]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D19] via-transparent to-[#0F1D19]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#172B25]/80 border border-[#D2A34A]/45 text-[#D2A34A] text-xs font-semibold tracking-[0.2em] uppercase mb-6 backdrop-blur-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('hero.eyebrow')}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-medium text-[#F5F0E6] leading-[1.06] tracking-tight"
            >
              {t('hero.headline')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-[#E8EEE5]/88 leading-relaxed max-w-2xl font-light"
            >
              {t('hero.subtitle')}
            </motion.p>

            {/* Interactive Search Bar */}
            <motion.form
              onSubmit={handleHeroSearch}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-9 max-w-2xl flex flex-col sm:flex-row gap-2.5 p-2 rounded-2xl sm:rounded-full bg-[#F5F0E6]/96 backdrop-blur-md shadow-2xl border border-white/40"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-5 h-5 text-[#172B25]/55 ml-4 shrink-0" />
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder={t('hero.searchPlaceholder')}
                  className="w-full px-3 py-3 bg-transparent text-[#172B25] placeholder:text-[#525A52]/80 text-sm sm:text-base focus:outline-none"
                />
              </div>
              <button
                type="submit"
                onClick={(e) => triggerVegetableDrop(e)}
                className="rg-sizzle-btn inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl sm:rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors shrink-0"
              >
                <span>{t('hero.searchButton')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.form>

            {/* Quick links / CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#E8EEE5]/85"
            >
              <Link
                to="/recipes"
                onClick={(e) => triggerVegetableDrop(e)}
                className="font-medium text-[#D2A34A] hover:underline"
              >
                {t('hero.primaryCta')} →
              </Link>
              <Link to="/ai-suggestions" className="hover:text-[#D2A34A] transition-colors">
                {t('hero.secondaryCta')}
              </Link>
              <Link to="/cooking-assistant" className="inline-flex items-center gap-1.5 hover:text-[#D2A34A] transition-colors">
                <Mic className="w-3.5 h-3.5 text-[#D2A34A]" /> Voice Kitchen Guide
              </Link>
            </motion.div>

            {/* Editorial stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl"
            >
              {[
                { num: '180+', label: t('hero.statRecipes') },
                { num: '03', label: t('hero.statLanguages') },
                { num: '28', label: t('hero.statStates') },
                { num: '48K', label: t('hero.statCooks') },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl sm:text-3xl text-[#D2A34A]">{stat.num}</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#A5B99C] mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE CATEGORIES */}
      <section className="py-20 lg:py-28 bg-[#F5F0E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('sections.categoriesEyebrow')}
            title={t('sections.categoriesTitle')}
            subtitle={t('sections.categoriesSubtitle')}
            action={
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#172B25] hover:text-[#B18432] transition-colors rg-link-underline"
              >
                {t('common.viewAll')} <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {categories.slice(0, 8).map((cat, idx) => (
              <ScrollReveal key={cat.id} delay={idx * 0.04}>
                <Link
                  to={`/recipes?category=${cat.slug}`}
                  className="group relative block rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[3/4] lg:aspect-[4/4.3] shadow-sm border border-[#172B25]/8"
                >
                  <ImageWithFallback
                    src={cat.image}
                    alt={getLocalized(cat.name, lang)}
                    aspect="w-full h-full"
                    imgClassName="group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D19]/90 via-[#0F1D19]/25 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                    <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.18em] text-[#D2A34A] mb-1">
                      {cat.region} · {cat.recipeCount} dishes
                    </p>
                    <h3 className="font-serif text-lg sm:text-2xl text-[#F5F0E6] leading-tight group-hover:text-[#D2A34A] transition-colors">
                      {getLocalized(cat.name, lang)}
                    </h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRENDING RECIPES */}
      <section className="py-20 lg:py-28 bg-[#E8EEE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('sections.trendingEyebrow')}
            title={t('sections.trendingTitle')}
            subtitle={t('sections.trendingSubtitle')}
            action={
              <Link
                to="/recipes"
                onClick={(e) => triggerVegetableDrop(e)}
                className="rg-sizzle-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                {t('common.viewAll')} <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {trendingRecipes.map((recipe, idx) => (
              <RecipeCard key={recipe.id} recipe={recipe} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. AI-POWERED RECIPE SUGGESTION SECTION (DARK MIDNIGHT GREEN) */}
      <section className="py-20 lg:py-28 bg-[#172B25] text-[#F5F0E6] rg-grain overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 mb-4">
                <span className="h-[1px] w-7 bg-[#D2A34A]" />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D2A34A]">
                  {t('sections.aiEyebrow')}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-[#F5F0E6]">
                {t('sections.aiTitle')}
              </h2>
              <p className="mt-4 text-base text-[#E8EEE5]/80 leading-relaxed">
                {t('sections.aiSubtitle')}
              </p>

              <p className="mt-7 text-xs uppercase tracking-[0.16em] text-[#A5B99C] mb-3">
                Tap ingredients in your kitchen:
              </p>
              <div className="flex flex-wrap gap-2">
                {PANTRY_CHIPS.map((chip) => {
                  const active = selectedChips.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all ${
                        active
                          ? 'bg-[#D2A34A] text-[#172B25] border-[#D2A34A]'
                          : 'bg-white/5 text-[#E8EEE5] border-white/15 hover:border-[#D2A34A]/60'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5" />}
                      {chip}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/ai-suggestions"
                  onClick={(e) => triggerVegetableDrop(e)}
                  className="rg-sizzle-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2A34A] text-[#172B25] text-sm font-semibold hover:bg-[#E5C17A] transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  {t('sections.aiCta')}
                </Link>
                <span className="text-[11px] text-[#A5B99C]">
                  Smart matching preview · Ready for AI API
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(aiMatchedRecipes.length > 0 ? aiMatchedRecipes : recipes.slice(0, 3)).map((r, i) => (
                <ScrollReveal key={r.id} delay={i * 0.08}>
                  <Link
                    to={`/recipes/${r.slug}`}
                    className="group block h-full rounded-2xl overflow-hidden bg-[#1F3931] border border-white/10 hover:border-[#D2A34A]/70 transition-all"
                  >
                    <ImageWithFallback
                      src={r.image}
                      alt={getLocalized(r.title, lang)}
                      aspect="aspect-[4/3]"
                      imgClassName="group-hover:scale-105"
                    />
                    <div className="p-4">
                      <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#D2A34A]">
                        {Math.min(98, 84 + i * 5)}% Pantry Match
                      </span>
                      <h3 className="font-serif text-lg text-[#F5F0E6] mt-1 leading-snug group-hover:text-[#D2A34A] transition-colors">
                        {getLocalized(r.title, lang)}
                      </h3>
                      <p className="text-xs text-[#A5B99C] mt-1.5">
                        {r.time} min · {r.region}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SEASONAL & REGIONAL DISCOVERY */}
      <section className="py-20 lg:py-28 bg-[#F5F0E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('sections.seasonalEyebrow')}
            title={t('sections.seasonalTitle')}
            subtitle={t('sections.seasonalSubtitle')}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {REGIONAL_SEASONS.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.08}>
                <Link
                  to={`/recipes/${item.recipeSlug}`}
                  className="group block rounded-2xl overflow-hidden bg-white border border-[#172B25]/8 hover:border-[#D2A34A]/60 transition-all h-full flex flex-col"
                >
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      aspect="aspect-[4/3]"
                      imgClassName="group-hover:scale-105"
                    />
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#172B25]/90 text-[#D2A34A] text-[10px] font-semibold uppercase tracking-[0.16em]">
                      {item.months}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7F9676]">
                      {item.season} · {item.region}
                    </p>
                    <h3 className="font-serif text-2xl text-[#172B25] mt-2 leading-snug group-hover:text-[#B18432] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#525A52] leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#172B25] group-hover:text-[#B18432]">
                      Explore dish <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. HOW RASOI GHAR WORKS */}
      <section className="py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#172B25]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('sections.howEyebrow')}
            title={t('sections.howTitle')}
            subtitle={t('sections.howSubtitle')}
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <ScrollReveal key={step.num} delay={idx * 0.06}>
                  <div className="relative p-6 rounded-2xl bg-[#F5F0E6]/70 border border-[#172B25]/8 h-full">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#172B25] text-[#D2A34A] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-serif text-3xl text-[#A5B99C]">{step.num}</span>
                    </div>
                    <h3 className="font-serif text-xl text-[#172B25] mb-2">{step.title}</h3>
                    <p className="text-sm text-[#525A52] leading-relaxed">{step.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FEATURED GROCERY INGREDIENTS */}
      <section className="py-20 lg:py-28 bg-[#F5F0E6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('sections.groceryEyebrow')}
            title={t('sections.groceryTitle')}
            subtitle={t('sections.grocerySubtitle')}
            action={
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#172B25] hover:text-[#B18432] transition-colors rg-link-underline"
              >
                Visit Pantry Shop <ArrowRight className="w-4 h-4" />
              </Link>
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod, idx) => (
              <ProductCard key={prod.id} product={prod} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMMUNITY REVIEWS */}
      <section className="py-20 lg:py-24 bg-[#E8EEE5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t('sections.reviewsEyebrow')}
            title={t('sections.reviewsTitle')}
            subtitle={t('sections.reviewsSubtitle')}
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {approvedReviews.map((rev, idx) => (
              <ScrollReveal key={rev.id} delay={idx * 0.08}>
                <div className="bg-white rounded-2xl p-7 border border-[#172B25]/8 shadow-xs h-full flex flex-col">
                  <Quote className="w-8 h-8 text-[#D2A34A]/55 mb-4" />
                  <p className="text-[#252925] text-[15px] leading-relaxed flex-1 italic font-serif">
                    “{rev.comment}”
                  </p>
                  <div className="mt-6 pt-5 border-t border-[#172B25]/8 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-[#172B25]">{rev.author}</p>
                      <p className="text-xs text-[#7F9676]">{rev.location} · {rev.recipeTitle}</p>
                    </div>
                    <RatingStars rating={rev.rating} />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER */}
      <section className="py-20 lg:py-24 bg-[#172B25] text-[#F5F0E6] rg-grain">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2.5 mb-3 justify-center">
            <span className="h-[1px] w-7 bg-[#D2A34A]" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D2A34A]">
              {t('sections.newsletterEyebrow')}
            </span>
            <span className="h-[1px] w-7 bg-[#D2A34A]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] leading-tight">
            {t('sections.newsletterTitle')}
          </h2>
          <p className="mt-4 text-base text-[#E8EEE5]/80 leading-relaxed">
            {t('sections.newsletterSubtitle')}
          </p>

          {subscribed ? (
            <div className="mt-8 inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1F3931] border border-[#D2A34A]/50 text-[#D2A34A] text-sm font-medium">
              <Check className="w-4 h-4" />
              {t('sections.newsletterSuccess')}
            </div>
          ) : (
            <form
              onSubmit={handleNewsletter}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={t('sections.newsletterPlaceholder')}
                className="flex-1 px-5 py-3.5 rounded-full bg-white text-[#172B25] placeholder:text-[#525A52]/70 text-sm focus:outline-none focus:ring-2 focus:ring-[#D2A34A]"
              />
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[#D2A34A] text-[#172B25] text-sm font-semibold hover:bg-[#E5C17A] transition-colors shrink-0"
              >
                {t('sections.newsletterButton')}
              </button>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
