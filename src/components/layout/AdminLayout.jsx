import { useState, useEffect } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Grid2x2,
  BookOpen,
  PlusSquare,
  Wheat,
  Languages,
  Package,
  ShoppingBag,
  MessageSquareQuote,
  MailQuestion,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Search,
} from 'lucide-react';
import { BrandLogo } from '../common/UIComponents';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const ADMIN_NAV = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/users', icon: Users, label: 'Manage Users' },
  { to: '/admin/categories', icon: Grid2x2, label: 'Categories' },
  { to: '/admin/recipes', icon: BookOpen, label: 'Manage Recipes' },
  { to: '/admin/recipes/new', icon: PlusSquare, label: 'Add Recipe' },
  { to: '/admin/ingredients', icon: Wheat, label: 'Ingredients' },
  { to: '/admin/languages', icon: Languages, label: 'Languages & i18n' },
  { to: '/admin/products', icon: Package, label: 'Grocery Products' },
  { to: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { to: '/admin/reviews', icon: MessageSquareQuote, label: 'Reviews' },
  { to: '/admin/queries', icon: MailQuestion, label: 'Contact Queries' },
  { to: '/admin/profile', icon: Settings, label: 'Profile & Settings' },
];

export default function AdminLayout() {
  const { adminUser, adminLogout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  if (!adminUser) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const handleLogout = () => {
    adminLogout();
    showToast('Signed out of Admin Studio', 'info');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-[#F3F5F1] text-[#252925]">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-[#0F1D19]/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Dark midnight green sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-[#172B25] text-[#F5F0E6] z-50 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
          <Link to="/admin">
            <BrandLogo dark />
            <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2A34A] mt-1.5 pl-11">
              Admin Studio
            </p>
          </Link>
          <button
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 no-scrollbar">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[#D2A34A] text-[#172B25] shadow-sm font-semibold'
                      : 'text-[#E8EEE5]/80 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 text-xs text-[#A5B99C] hover:text-white hover:bg-white/10 transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-300 hover:bg-rose-500/15 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#172B25]/8 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#172B25] hover:bg-[#E8EEE5]"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative hidden sm:block w-72">
              <Search className="w-4 h-4 text-[#7F9676] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Quick jump or search recipes..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                    navigate(`/admin/recipes?q=${encodeURIComponent(e.currentTarget.value.trim())}`);
                  }
                }}
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#F3F5F1] border border-[#172B25]/10 text-sm focus:outline-none focus:border-[#D2A34A]"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8EEE5] text-[#172B25] text-[11px] font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Demo Mode (Local Store)
            </span>
            <Link to="/admin/profile" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#172B25] text-[#D2A34A] font-serif font-semibold flex items-center justify-center text-sm">
                {adminUser.name.charAt(0)}
              </div>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-semibold text-[#172B25]">{adminUser.name}</p>
                <p className="text-[11px] text-[#525A52]">{adminUser.role}</p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
