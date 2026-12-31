import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag, CheckCircle2, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { PageTransition } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import { RatingStars, StatusBadge } from '../../components/common/Badges';
import ProductCard from '../../components/shop/ProductCard';
import { formatPrice, getLocalized } from '../../utils/formatters';

export default function ProductDetails() {
  const { slug } = useParams();
  const { products } = useData();
  const { lang } = useLanguage();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const product = products.find((p) => p.slug === slug || p.id === slug) || products[0];
  const [qty, setQty] = useState(1);

  const name = getLocalized(product.name, lang);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#172B25] hover:text-[#B18432] mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Pantry Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden border border-[#172B25]/10 shadow-lg">
              <ImageWithFallback src={product.image} alt={name} aspect="aspect-[4/3]" loading="eager" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#E8EEE5] text-[#172B25] text-xs font-semibold uppercase tracking-wider">
                {product.category}
              </span>
              <StatusBadge status={product.stock > 0 ? 'In Stock' : 'Out of Stock'} />
              {product.badge && (
                <span className="px-3 py-1 rounded-full bg-[#172B25] text-[#D2A34A] text-xs font-semibold">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-[#172B25] leading-tight">
              {name}
            </h1>

            <div className="flex flex-wrap items-center gap-4">
              <RatingStars rating={product.rating} count={product.reviewCount} size="md" />
              <span className="inline-flex items-center gap-1 text-xs text-[#525A52]">
                <MapPin className="w-3.5 h-3.5 text-[#D2A34A]" /> {product.origin}
              </span>
            </div>

            <div className="flex items-baseline gap-3 pt-2">
              <span className="font-serif text-4xl text-[#172B25]">{formatPrice(product.price)}</span>
              {product.mrp > product.price && (
                <span className="text-lg text-[#525A52] line-through">{formatPrice(product.mrp)}</span>
              )}
              <span className="text-xs text-[#7F9676]">({product.weight})</span>
            </div>

            <p className="text-base text-[#525A52] leading-relaxed">
              {getLocalized(product.description, lang)}
            </p>

            <ul className="space-y-2 pt-2">
              {(product.highlights || []).map((h) => (
                <li key={h} className="flex items-center gap-2.5 text-sm text-[#172B25]">
                  <CheckCircle2 className="w-4 h-4 text-[#7F9676] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#172B25]/20 bg-white">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 text-base font-semibold hover:text-[#B18432]"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="px-4 py-3 text-base font-semibold hover:text-[#B18432]"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => {
                  addToCart(product, qty);
                  showToast(`Added ${qty} × ${name} to cart`);
                }}
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Cart — {formatPrice(product.price * qty)}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#172B25]/10">
              <div className="flex items-center gap-2.5 text-xs text-[#525A52]">
                <Truck className="w-4 h-4 text-[#D2A34A] shrink-0" />
                <span>Complimentary shipping over ₹999</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-[#525A52]">
                <ShieldCheck className="w-4 h-4 text-[#D2A34A] shrink-0" />
                <span>Farm-direct single-harvest purity</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="font-serif text-3xl text-[#172B25] mb-8">More From the Pantry</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
