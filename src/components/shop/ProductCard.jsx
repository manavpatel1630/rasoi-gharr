import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import ImageWithFallback from '../common/ImageWithFallback';
import { useLanguage } from '../../context/LanguageContext';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice, getLocalized } from '../../utils/formatters';

export default function ProductCard({ product, index = 0 }) {
  const { lang, t } = useLanguage();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const name = getLocalized(product.name, lang);
  const discount = product.mrp > product.price ? Math.round(((product.mrp - product.price) / product.mrp) * 100) : 0;

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`${name} added to your pantry cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="group bg-white rounded-2xl overflow-hidden border border-[#172B25]/8 hover:border-[#D2A34A]/60 transition-all duration-300 flex flex-col"
    >
      <Link to={`/shop/${product.slug}`} className="relative block overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={name}
          aspect="aspect-[4/3]"
          imgClassName="group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#172B25] text-[#D2A34A] text-[10px] font-semibold tracking-[0.14em] uppercase">
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#F5F0E6] text-[#172B25] text-[10px] font-bold">
            -{discount}%
          </span>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#7F9676]">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#172B25]">
            <Star className="w-3.5 h-3.5 fill-[#D2A34A] text-[#D2A34A]" />
            {Number(product.rating).toFixed(1)}
          </span>
        </div>

        <Link to={`/shop/${product.slug}`}>
          <h3 className="font-serif text-lg font-medium text-[#172B25] leading-snug group-hover:text-[#B18432] transition-colors line-clamp-1">
            {name}
          </h3>
        </Link>

        <p className="text-xs text-[#525A52] mt-1">{product.weight} · {product.origin}</p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-[#172B25]">{formatPrice(product.price)}</span>
            {product.mrp > product.price && (
              <span className="text-xs text-[#525A52] line-through">{formatPrice(product.mrp)}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#172B25] text-[#F5F0E6] text-xs font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{t('common.addToCart')}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
