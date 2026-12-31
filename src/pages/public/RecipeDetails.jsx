import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Users,
  Flame,
  Heart,
  ShoppingBag,
  Check,
  ArrowLeft,
  Play,
  Printer,
  Share2,
  ChefHat,
  Languages,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useCart, useWishlist } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { PageTransition } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import { RatingStars, StatusBadge } from '../../components/common/Badges';
import RecipeCard from '../../components/recipes/RecipeCard';
import { formatTime, getLocalized, formatDate } from '../../utils/formatters';

export default function RecipeDetails() {
  const { slug } = useParams();
  const { recipes, products, reviews, addReview } = useData();
  const { lang, setLang, languages, t } = useLanguage();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const recipe = recipes.find((r) => r.slug === slug || r.id === slug) || recipes[0];
  const [checkedIngs, setCheckedIngs] = useState([]);
  const [servings, setServings] = useState(recipe.servings || 4);
  const [showVideo, setShowVideo] = useState(false);
  const [reviewForm, setReviewForm] = useState({ author: '', rating: 5, comment: '' });

  const saved = isWishlisted(recipe.id);
  const title = getLocalized(recipe.title, lang);
  const description = getLocalized(recipe.description, lang);
  const steps = recipe.steps?.[lang] || recipe.steps?.en || [];
  const related = recipes.filter((r) => r.id !== recipe.id).slice(0, 3);
  const recipeReviews = reviews.filter((r) => r.recipeId === recipe.id || r.status === 'Approved').slice(0, 5);

  const toggleIng = (id) => {
    setCheckedIngs((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const handleAddAllIngredients = () => {
    const matchedProducts = new Map();
    recipe.ingredients.forEach((ing) => {
      const prod = products.find((p) => p.id === ing.productId);
      if (prod) matchedProducts.set(prod.id, prod);
    });
    if (matchedProducts.size === 0 && products[0]) {
      matchedProducts.set(products[0].id, products[0]);
    }
    matchedProducts.forEach((prod) => addToCart(prod, 1));
    showToast(`Added ${matchedProducts.size} pantry staples for "${title}" to cart`);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.author.trim() || !reviewForm.comment.trim()) {
      showToast('Please enter your name and reflection', 'error');
      return;
    }
    addReview({
      id: `rev-${Date.now()}`,
      recipeId: recipe.id,
      recipeTitle: getLocalized(recipe.title, 'en'),
      author: reviewForm.author.trim(),
      location: 'Rasoi Ghar Reader',
      rating: reviewForm.rating,
      comment: reviewForm.comment.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: 'Approved',
    });
    setReviewForm({ author: '', rating: 5, comment: '' });
    showToast('Thank you! Your review has been published.');
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to="/recipes"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#B18432] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Recipes
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#525A52] inline-flex items-center gap-1 mr-1">
              <Languages className="w-3.5 h-3.5 text-[#D2A34A]" /> Read in:
            </span>
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => setLang(l.code)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  lang === l.code
                    ? 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]'
                    : 'bg-white text-[#172B25] border-[#172B25]/15 hover:border-[#D2A34A]'
                }`}
              >
                {l.nativeLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-[#172B25]/10">
              <ImageWithFallback
                src={recipe.image}
                alt={title}
                aspect="aspect-[4/3]"
                loading="eager"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-[#E8EEE5] text-[#172B25] text-xs font-semibold uppercase tracking-wider">
                {recipe.region}
              </span>
              <StatusBadge status={recipe.difficulty} />
              {(recipe.dietary || []).map((tag) => (
                <span key={tag} className="px-2.5 py-0.5 rounded-full border border-[#172B25]/15 text-[11px] text-[#525A52]">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#172B25] leading-[1.12]">
              {title}
            </h1>
            <p className="mt-4 text-base text-[#525A52] leading-relaxed">{description}</p>

            <div className="mt-5 flex items-center justify-between gap-4 pb-5 border-b border-[#172B25]/10">
              <RatingStars rating={recipe.rating} count={recipe.reviewCount} size="md" />
              <span className="inline-flex items-center gap-1.5 text-xs text-[#525A52]">
                <ChefHat className="w-4 h-4 text-[#D2A34A]" /> {recipe.author}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-6">
              <div className="p-4 rounded-2xl bg-white border border-[#172B25]/8 text-center">
                <Clock className="w-5 h-5 text-[#D2A34A] mx-auto mb-1.5" />
                <p className="text-[11px] uppercase tracking-wider text-[#7F9676]">Time</p>
                <p className="text-sm font-semibold text-[#172B25] mt-0.5">{formatTime(recipe.time, lang)}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#172B25]/8 text-center">
                <Users className="w-5 h-5 text-[#D2A34A] mx-auto mb-1.5" />
                <p className="text-[11px] uppercase tracking-wider text-[#7F9676]">Servings</p>
                <div className="flex items-center justify-center gap-2 mt-0.5">
                  <button
                    onClick={() => setServings((s) => Math.max(1, s - 1))}
                    className="w-5 h-5 rounded-full bg-[#E8EEE5] text-xs font-bold"
                  >
                    -
                  </button>
                  <span className="text-sm font-semibold text-[#172B25]">{servings}</span>
                  <button
                    onClick={() => setServings((s) => Math.min(16, s + 1))}
                    className="w-5 h-5 rounded-full bg-[#E8EEE5] text-xs font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-white border border-[#172B25]/8 text-center">
                <Flame className="w-5 h-5 text-[#D2A34A] mx-auto mb-1.5" />
                <p className="text-[11px] uppercase tracking-wider text-[#7F9676]">Energy</p>
                <p className="text-sm font-semibold text-[#172B25] mt-0.5">{recipe.calories} kcal</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleAddAllIngredients}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                {t('common.shopIngredients')}
              </button>
              <button
                onClick={() => {
                  toggleWishlist(recipe.id);
                  showToast(saved ? 'Removed from wishlist' : 'Saved to your wishlist', saved ? 'info' : 'success');
                }}
                className={`px-4 py-3.5 rounded-full border transition-colors ${
                  saved
                    ? 'bg-[#D2A34A] border-[#D2A34A] text-[#172B25]'
                    : 'bg-white border-[#172B25]/15 text-[#172B25] hover:border-[#D2A34A]'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-[#172B25]' : ''}`} />
              </button>
              <button
                onClick={() => window.print()}
                className="px-4 py-3.5 rounded-full bg-white border border-[#172B25]/15 text-[#172B25] hover:border-[#D2A34A] transition-colors"
                aria-label="Print recipe"
              >
                <Printer className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  showToast('Recipe link copied to clipboard', 'info');
                }}
                className="px-4 py-3.5 rounded-full bg-white border border-[#172B25]/15 text-[#172B25] hover:border-[#D2A34A] transition-colors"
                aria-label="Share recipe"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Ingredients + Steps */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#172B25]/8 sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif text-2xl text-[#172B25]">Ingredients</h2>
                <span className="text-xs text-[#7F9676]">
                  {checkedIngs.length}/{recipe.ingredients.length} prepped
                </span>
              </div>
              <ul className="space-y-3">
                {recipe.ingredients.map((ing) => {
                  const checked = checkedIngs.includes(ing.id);
                  return (
                    <li key={ing.id}>
                      <button
                        type="button"
                        onClick={() => toggleIng(ing.id)}
                        className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left transition-all ${
                          checked
                            ? 'bg-[#E8EEE5] border-[#A5B99C] text-[#525A52]'
                            : 'bg-[#F5F0E6]/50 border-[#172B25]/8 hover:border-[#D2A34A]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                            checked ? 'bg-[#172B25] border-[#172B25] text-[#D2A34A]' : 'border-[#172B25]/30 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${checked ? 'line-through' : 'text-[#172B25]'}`}>
                            {getLocalized(ing.name, lang)}
                          </p>
                          <p className="text-xs text-[#7F9676]">{ing.quantity}</p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <button
                onClick={handleAddAllIngredients}
                className="w-full mt-6 py-3 rounded-full bg-[#172B25] text-[#F5F0E6] text-xs font-semibold uppercase tracking-wider hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                Add Pantry Items to Cart
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10">
            {/* Step by step */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#172B25]/8">
              <h2 className="font-serif text-3xl text-[#172B25] mb-6">Step-by-Step Method</h2>
              <ol className="space-y-6">
                {steps.map((step, i) => (
                  <li key={i} className="flex gap-4 sm:gap-5">
                    <span className="w-10 h-10 rounded-full bg-[#172B25] text-[#D2A34A] font-serif text-lg flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <div className="pt-1.5 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7F9676] mb-1">
                        Step {i + 1}
                      </p>
                      <p className="text-[15px] sm:text-base text-[#252925] leading-relaxed">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Cooking Video Section */}
            <div className="bg-[#172B25] text-[#F5F0E6] rounded-3xl p-6 sm:p-8 rg-grain">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#D2A34A] font-semibold">
                    Kitchen Film · {recipe.videoDuration}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl mt-1">Watch Chef’s Technique</h2>
                </div>
                <Link
                  to="/cooking-assistant"
                  className="px-4 py-2 rounded-full border border-[#D2A34A]/50 text-[#D2A34A] text-xs font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
                >
                  Open Voice Guide
                </Link>
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-video bg-[#0F1D19]">
                {!showVideo ? (
                  <>
                    <img
                      src={recipe.image}
                      alt={title}
                      className="w-full h-full object-cover opacity-65"
                    />
                    <button
                      type="button"
                      onClick={() => setShowVideo(true)}
                      className="absolute inset-0 flex flex-col items-center justify-center gap-3 group"
                    >
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D2A34A] text-[#172B25] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 fill-[#172B25] ml-1" />
                      </span>
                      <span className="text-sm font-medium text-[#F5F0E6]">
                        Preview Cooking Walkthrough (Demo Placeholder)
                      </span>
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0F1D19]">
                    <ChefHat className="w-12 h-12 text-[#D2A34A] mb-3" />
                    <p className="font-serif text-2xl text-[#F5F0E6]">{title}</p>
                    <p className="text-sm text-[#A5B99C] mt-2 max-w-md">
                      Video streaming slot ready for CDN / YouTube embeds once your backend media library is connected.
                    </p>
                    <button
                      onClick={() => setShowVideo(false)}
                      className="mt-5 px-5 py-2 rounded-full bg-white/10 text-xs font-medium hover:bg-white/20"
                    >
                      Close Preview
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#172B25]/8">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#172B25] mb-6">
                Community Reviews & Notes
              </h2>
              <div className="space-y-4 mb-8">
                {recipeReviews.map((rev) => (
                  <div key={rev.id} className="p-4 rounded-2xl bg-[#F5F0E6]/60 border border-[#172B25]/8">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div>
                        <p className="text-sm font-semibold text-[#172B25]">{rev.author}</p>
                        <p className="text-xs text-[#7F9676]">{rev.location} · {formatDate(rev.date)}</p>
                      </div>
                      <RatingStars rating={rev.rating} />
                    </div>
                    <p className="text-sm text-[#252925] leading-relaxed">{rev.comment}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleReviewSubmit} className="pt-6 border-t border-[#172B25]/10 space-y-4">
                <h3 className="font-serif text-xl text-[#172B25]">Leave a Kitchen Note</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={reviewForm.author}
                    onChange={(e) => setReviewForm({ ...reviewForm, author: e.target.value })}
                    className="px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
                  />
                  <select
                    value={reviewForm.rating}
                    onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                    className="px-4 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
                  >
                    <option value={5}>5 Stars — Exceptional</option>
                    <option value={4}>4 Stars — Very Good</option>
                    <option value={3}>3 Stars — Good</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  placeholder="Share a tip, swap, or family twist..."
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-sm focus:outline-none focus:border-[#D2A34A]"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Related */}
        <div className="mt-20">
          <h2 className="font-serif text-3xl text-[#172B25] mb-8">Related Heritage Recipes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {related.map((r, i) => (
              <RecipeCard key={r.id} recipe={r} index={i} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
