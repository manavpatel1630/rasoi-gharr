import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  Sparkles,
  Mic,
  Languages,
  ShieldCheck,
  LogOut,
  Package,
} from 'lucide-react';
import { BrandLogo } from '../common/UIComponents';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../../context/LanguageContext';
import { useCart, useWishlist } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { t } = useLanguage();
  const { count: cartCount } = useCart();
  const { count: wishCount } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [query, setQuery] = useState('');

  const isHome = location.pathname === '/';
  const transparent = isHome && !scrolled && !mobileOpen && !searchOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
    setQuery('');
  };

  const navLinks = [
    { to: '/recipes', label: t('nav.recipes') },
    { to: '/categories', label: t('nav.categories') },
    { to: '/ai-suggestions', label: t('nav.aiChef') },
    { to: '/multilingual', label: t('nav.multilingual') },
    { to: '/shop', label: t('nav.shop') },
    { to: '/about', label: t('nav.about') },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          transparent
            ? 'bg-gradient-to-b from-[#0F1D19]/80 via-[#0F1D19]/35 to-transparent py-4'
            : 'bg-[#F5F0E6]/95 backdrop-blur-md border-b border-[#172B25]/10 py-3 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="shrink-0" aria-label="Rasoi Ghar Home">
              <BrandLogo dark={transparent} />
            </Link>

            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors rg-link-underline whitespace-nowrap ${
                      transparent
                        ? isActive
                          ? 'text-[#D2A34A]'
                          : 'text-[#F5F0E6]/90 hover:text-white'
                        : isActive
                        ? 'text-[#B18432]'
                        : 'text-[#172B25] hover:text-[#B18432]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <LanguageSelector dark={transparent} />

              <button
                type="button"
                onClick={() => setSearchOpen((o) => !o)}
                className={`p-2 rounded-full transition-colors ${
                  transparent
                    ? 'text-[#F5F0E6] hover:bg-white/15'
                    : 'text-[#172B25] hover:bg-[#E8EEE5]'
                }`}
                aria-label="Search recipes"
              >
                <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>

              <Link
                to="/wishlist"
                className={`relative p-2 rounded-full transition-colors hidden sm:flex ${
                  transparent
                    ? 'text-[#F5F0E6] hover:bg-white/15'
                    : 'text-[#172B25] hover:bg-[#E8EEE5]'
                }`}
                aria-label="Wishlist"
              >
                <Heart className="w-[18px] h-[18px]" />
                {wishCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#D2A34A] text-[#172B25] text-[10px] font-bold flex items-center justify-center">
                    {wishCount}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className={`relative p-2 rounded-full transition-colors ${
                  transparent
                    ? 'text-[#F5F0E6] hover:bg-white/15'
                    : 'text-[#172B25] hover:bg-[#E8EEE5]'
                }`}
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                {cartCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#D2A34A] text-[#172B25] text-[10px] font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="relative hidden sm:block">
                  <button
                    type="button"
                    onClick={() => setProfileOpen((o) => !o)}
                    className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border text-xs font-medium transition-colors ${
                      transparent
                        ? 'border-white/25 text-[#F5F0E6] bg-white/10 hover:border-[#D2A34A]'
                        : 'border-[#172B25]/15 text-[#172B25] bg-white hover:border-[#D2A34A]'
                    }`}
                  >
                    <span className="w-6 h-6 rounded-full bg-[#D2A34A] text-[#172B25] font-bold flex items-center justify-center text-[11px]">
                      {user.name?.charAt(0) || 'U'}
                    </span>
                    <span className="max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="absolute right-0 mt-2 w-52 rounded-xl bg-white shadow-xl border border-[#172B25]/10 py-1.5 z-50"
                      >
                        <div className="px-3.5 py-2 border-b border-[#172B25]/8">
                          <p className="text-sm font-semibold text-[#172B25] truncate">{user.name}</p>
                          <p className="text-xs text-[#525A52] truncate">{user.email}</p>
                        </div>
                        <Link to="/profile" className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#252925] hover:bg-[#F5F0E6]">
                          <User className="w-4 h-4 text-[#7F9676]" /> {t('nav.profile')}
                        </Link>
                        <Link to="/orders" className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#252925] hover:bg-[#F5F0E6]">
                          <Package className="w-4 h-4 text-[#7F9676]" /> {t('nav.orders')}
                        </Link>
                        <Link to="/admin/login" className="flex items-center gap-2.5 px-3.5 py-2 text-sm text-[#252925] hover:bg-[#F5F0E6]">
                          <ShieldCheck className="w-4 h-4 text-[#D2A34A]" /> {t('nav.admin')}
                        </Link>
                        <button
                          type="button"
                          onClick={logout}
                          className="w-full flex items-center gap-2.5 px-3.5 py-2 text-sm text-rose-700 hover:bg-rose-50 border-t border-[#172B25]/8 mt-1"
                        >
                          <LogOut className="w-4 h-4" /> {t('nav.logout')}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  to="/login"
                  className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-colors ${
                    transparent
                      ? 'bg-[#D2A34A] text-[#172B25] hover:bg-[#E5C17A]'
                      : 'bg-[#172B25] text-[#F5F0E6] hover:bg-[#D2A34A] hover:text-[#172B25]'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  {t('nav.login')}
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobileOpen((o) => !o)}
                className={`lg:hidden p-2 rounded-full transition-colors ${
                  transparent
                    ? 'text-[#F5F0E6] hover:bg-white/15'
                    : 'text-[#172B25] hover:bg-[#E8EEE5]'
                }`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Expandable search bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleSearch}
                className="overflow-hidden"
              >
                <div className="pt-3 pb-1 flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-[#7F9676] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      autoFocus
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t('nav.searchPlaceholder')}
                      className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white text-[#172B25] placeholder:text-[#525A52]/70 border border-[#172B25]/15 focus:border-[#D2A34A] focus:outline-none text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
                  >
                    {t('hero.searchButton')}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0F1D19]/60 backdrop-blur-xs z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-[#172B25] text-[#F5F0E6] z-50 lg:hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <BrandLogo dark />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 text-[#F5F0E6]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="block px-3 py-2.5 rounded-xl text-base font-medium text-[#F5F0E6] hover:bg-white/10 hover:text-[#D2A34A] transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link to="/cooking-assistant" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-base font-medium text-[#F5F0E6] hover:bg-white/10">
                  <Mic className="w-4 h-4 text-[#D2A34A]" /> {t('nav.voiceAssistant')}
                </Link>
                <Link to="/wishlist" className="flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-medium text-[#F5F0E6] hover:bg-white/10">
                  <span className="flex items-center gap-2.5">
                    <Heart className="w-4 h-4 text-[#D2A34A]" /> {t('nav.wishlist')}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-[#D2A34A] text-[#172B25] font-semibold">
                    {wishCount}
                  </span>
                </Link>
                <Link to="/orders" className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-base font-medium text-[#F5F0E6] hover:bg-white/10">
                  <Package className="w-4 h-4 text-[#A5B99C]" /> {t('nav.orders')}
                </Link>
                <Link to="/contact" className="block px-3 py-2.5 rounded-xl text-base font-medium text-[#F5F0E6] hover:bg-white/10">
                  {t('nav.contact')}
                </Link>

                <div className="pt-4 mt-4 border-t border-white/10 space-y-2">
                  <Link
                    to="/ai-suggestions"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/5 text-sm text-[#D2A34A]"
                  >
                    <Sparkles className="w-4 h-4" /> Smart Pantry Recipe Finder
                  </Link>
                  <Link
                    to="/multilingual"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/5 text-sm text-[#A5B99C]"
                  >
                    <Languages className="w-4 h-4" /> EN · हिन्दी · ગુજરાતી
                  </Link>
                  <Link
                    to="/admin/login"
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/5 text-sm text-[#F5F0E6]/80"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#D2A34A]" /> {t('nav.admin')}
                  </Link>
                </div>
              </div>

              <div className="p-5 border-t border-white/10">
                {user ? (
                  <div className="flex items-center justify-between gap-2">
                    <Link to="/profile" className="flex items-center gap-2.5 min-w-0">
                      <span className="w-9 h-9 rounded-full bg-[#D2A34A] text-[#172B25] font-bold flex items-center justify-center shrink-0">
                        {user.name?.charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{user.name}</p>
                        <p className="text-xs text-[#A5B99C] truncate">{t('nav.profile')}</p>
                      </div>
                    </Link>
                    <button onClick={logout} className="p-2 rounded-lg bg-white/10 text-rose-300" aria-label="Logout">
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      to="/login"
                      className="text-center py-2.5 rounded-full border border-[#D2A34A]/60 text-[#F5F0E6] text-sm font-medium"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/register"
                      className="text-center py-2.5 rounded-full bg-[#D2A34A] text-[#172B25] text-sm font-semibold"
                    >
                      {t('nav.register')}
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
