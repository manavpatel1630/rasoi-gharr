import { Link } from 'react-router-dom';
import { Clock, Heart, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import ImageWithFallback from '../common/ImageWithFallback';
import { useLanguage } from '../../context/LanguageContext';
import { useWishlist } from '../../context/CartContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatTime, getLocalized } from '../../utils/formatters';

export default function RecipeCard({ recipe, index = 0 }) {
  const { lang, t } = useLanguage();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { categories } = useData();
  const { showToast } = useToast();

  const saved = isWishlisted(recipe.id);
  const category = categories.find((c) => c.slug === recipe.category || c.id === recipe.category);
  const title = getLocalized(recipe.title, lang);
  const catLabel = category ? getLocalized(category.name, lang) : recipe.category;

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(recipe.id);
    showToast(saved ? `Removed "${title}" from wishlist` : `Saved "${title}" to wishlist`, saved ? 'info' : 'success');
  };

  const diffLabel =
    recipe.difficulty === 'Easy'
      ? t('common.easy')
      : recipe.difficulty === 'Hard'
      ? t('common.hard')
      : t('common.medium');

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="rg-sizzle-card group bg-white rounded-2xl overflow-hidden border border-[#172B25]/8 hover:border-[#D2A34A]/60 shadow-[0_6px_30px_-18px_rgba(23,43,37,0.22)] hover:shadow-[0_20px_44px_-22px_rgba(23,43,37,0.34)] transition-all duration-300 flex flex-col"
    >
      <Link to={`/recipes/${recipe.slug}`} className="relative block overflow-hidden">
        <ImageWithFallback
          src={recipe.image}
          alt={title}
          aspect="aspect-[4/3]"
          imgClassName="group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#172B25]/55 via-transparent to-transparent opacity-70" />

        {/* Subtle sizzling steam & micro oil bubbles on hover */}
        <div className="rg-sizzle-fx" aria-hidden="true">
          <span className="rg-sizzle-steam rg-sizzle-steam-1" />
          <span className="rg-sizzle-steam rg-sizzle-steam-2" />
          <span className="rg-sizzle-steam rg-sizzle-steam-3" />
          <span className="rg-sizzle-bubble rg-sizzle-b1" />
          <span className="rg-sizzle-bubble rg-sizzle-b2" />
          <span className="rg-sizzle-bubble rg-sizzle-b3" />
          <span className="rg-sizzle-bubble rg-sizzle-b4" />
        </div>

        {/* Category pill */}
        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#F5F0E6]/95 text-[#172B25] text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm">
          {catLabel}
        </span>

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          aria-label={saved ? 'Remove from wishlist' : 'Save recipe'}
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm ${
            saved
              ? 'bg-[#D2A34A] text-[#172B25] scale-105'
              : 'bg-[#172B25]/55 text-white hover:bg-[#172B25]'
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? 'fill-[#172B25]' : ''}`} />
        </button>

        {/* Bottom rating & time overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white text-xs">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#172B25]/75 backdrop-blur-sm">
            <Clock className="w-3.5 h-3.5 text-[#D2A34A]" />
            {formatTime(recipe.time, lang)}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#172B25]/75 backdrop-blur-sm font-medium">
            <Star className="w-3.5 h-3.5 fill-[#D2A34A] text-[#D2A34A]" />
            {Number(recipe.rating).toFixed(1)}
          </span>
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7F9676] mb-2">
          <span>{recipe.region}</span>
          <span className="inline-flex items-center gap-1 text-[#B18432]">
            {recipe.trending && <Sparkles className="w-3 h-3" />}
            {diffLabel}
          </span>
        </div>

        <Link to={`/recipes/${recipe.slug}`}>
          <h3 className="font-serif text-xl font-medium text-[#172B25] leading-snug group-hover:text-[#B18432] transition-colors line-clamp-1">
            {title}
          </h3>
        </Link>

        <p className="mt-2 text-sm text-[#525A52] leading-relaxed line-clamp-2 flex-1">
          {getLocalized(recipe.description, lang)}
        </p>

        <div className="mt-4 pt-4 border-t border-[#172B25]/8 flex items-center justify-between text-xs">
          <span className="text-[#525A52]">{recipe.author}</span>
          <Link
            to={`/recipes/${recipe.slug}`}
            className="font-semibold text-[#172B25] hover:text-[#B18432] transition-colors rg-link-underline"
          >
            {t('common.readRecipe')} →
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
