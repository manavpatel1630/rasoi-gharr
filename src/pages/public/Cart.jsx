import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';
import ImageWithFallback from '../../components/common/ImageWithFallback';
import { EmptyState } from '../../components/common/Badges';
import { formatPrice, getLocalized } from '../../utils/formatters';

export default function Cart() {
  const { items, subtotal, shipping, total, updateQuantity, removeFromCart, clearCart } = useCart();
  const { addOrder } = useData();
  const { user } = useAuth();
  const { lang } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [address, setAddress] = useState('14 Heritage Courtyard, Navrangpura, Ahmedabad 380009');
  const [placed, setPlaced] = useState(null);

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!address.trim()) {
      showToast('Please enter a delivery address', 'error');
      return;
    }
    const orderId = `RG-${Math.floor(10500 + Math.random() * 800)}`;
    const newOrder = {
      id: orderId,
      customer: user?.name || 'Guest Cook',
      email: user?.email || 'guest@rasoighar.in',
      date: new Date().toISOString().slice(0, 10),
      items: items.map((i) => ({
        productId: i.productId,
        name: getLocalized(i.name, 'en'),
        qty: i.quantity,
        price: i.price,
      })),
      total,
      status: 'Processing',
      paymentMethod: 'Demo Checkout (No Payment Charged)',
      address: address.trim(),
    };
    addOrder(newOrder);
    clearCart();
    setPlaced(orderId);
    showToast(`Demo order ${orderId} recorded!`);
  };

  if (placed) {
    return (
      <PageTransition>
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
          <div className="w-16 h-16 rounded-full bg-[#E8EEE5] text-[#172B25] flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8 text-[#172B25]" />
          </div>
          <h1 className="font-serif text-4xl text-[#172B25] mb-3">Order Recorded</h1>
          <p className="text-base text-[#525A52] mb-2">
            Demo order reference <strong className="text-[#172B25]">{placed}</strong> has been saved to your local order history.
          </p>
          <p className="text-xs text-[#7F9676] mb-8">
            No real payment was processed. Connect Razorpay / Stripe via your future Node.js backend to accept live orders.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate('/orders')}
              className="px-6 py-3 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
            >
              View My Orders
            </button>
            <Link
              to="/shop"
              className="px-6 py-3 rounded-full border border-[#172B25]/20 text-[#172B25] text-sm font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-14 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Pantry Bag"
            title="Shopping Cart"
            subtitle="Complimentary express delivery across India on orders of ₹999 and above."
            dark
          />
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title="Your pantry cart is empty"
            description="Explore single-origin spices, Gir cow A2 ghee, stone-ground flours, or add ingredients directly from any recipe."
            action={
              <Link
                to="/shop"
                className="px-6 py-3 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                Browse Pantry Shop
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="bg-white rounded-2xl p-4 sm:p-5 border border-[#172B25]/8 flex flex-col sm:flex-row gap-4 sm:items-center"
                >
                  <Link to={`/shop/${item.slug}`} className="w-full sm:w-28 shrink-0 rounded-xl overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={getLocalized(item.name, lang)}
                      aspect="aspect-[4/3]"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-[#7F9676]">{item.category}</p>
                    <Link to={`/shop/${item.slug}`}>
                      <h3 className="font-serif text-xl text-[#172B25] hover:text-[#B18432] truncate">
                        {getLocalized(item.name, lang)}
                      </h3>
                    </Link>
                    <p className="text-xs text-[#525A52] mt-0.5">{item.weight} · {formatPrice(item.price)} each</p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4">
                    <div className="inline-flex items-center rounded-full border border-[#172B25]/15 bg-[#F5F0E6]/60">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="px-3 py-1.5 text-sm font-semibold"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="px-3 py-1.5 text-sm font-semibold"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-base font-semibold text-[#172B25] w-20 text-right">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <button
                      onClick={() => {
                        removeFromCart(item.productId);
                        showToast('Item removed from cart', 'info');
                      }}
                      className="p-2 rounded-full text-rose-600 hover:bg-rose-50"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleCheckout}
              className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-[#172B25]/8 space-y-5 lg:sticky top-24"
            >
              <h2 className="font-serif text-2xl text-[#172B25]">Order Summary</h2>
              <div className="space-y-3 text-sm pb-4 border-b border-[#172B25]/10">
                <div className="flex justify-between">
                  <span className="text-[#525A52]">Subtotal</span>
                  <span className="font-medium text-[#172B25]">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#525A52]">Shipping</span>
                  <span className="font-medium text-[#172B25]">
                    {shipping === 0 ? <span className="text-emerald-700">Free</span> : formatPrice(shipping)}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-[#B18432]">
                    Add {formatPrice(999 - subtotal)} more for complimentary delivery.
                  </p>
                )}
              </div>

              <div className="flex justify-between items-baseline">
                <span className="font-medium text-[#172B25]">Total</span>
                <span className="font-serif text-3xl text-[#172B25]">{formatPrice(total)}</span>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#7F9676] block mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E6]/60 border border-[#172B25]/15 text-xs focus:outline-none focus:border-[#D2A34A]"
                />
              </div>

              <div className="flex items-start gap-2 p-3 rounded-xl bg-[#E8EEE5] text-[11px] text-[#172B25]">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#172B25]" />
                <span>Demo checkout only — no real payment gateway is charged.</span>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
              >
                Place Demo Order <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
