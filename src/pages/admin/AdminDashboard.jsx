import { Link } from 'react-router-dom';
import {
  BookOpen,
  Users,
  ShoppingBag,
  Package,
  IndianRupee,
  MessageSquareQuote,
  MailQuestion,
  Plus,
  ArrowRight,
} from 'lucide-react';
import { useData } from '../../context/DataContext';
import { AdminPageHeader, StatCard } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';
import { formatPrice, formatDate, getLocalized } from '../../utils/formatters';

export default function AdminDashboard() {
  const { recipes, users, orders, products, reviews, queries } = useData();
  const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const openQueries = queries.filter((q) => q.status === 'Open').length;

  const barData = [
    { label: 'Jul', val: 42 },
    { label: 'Aug', val: 58 },
    { label: 'Sep', val: 65 },
    { label: 'Oct', val: 88 },
    { label: 'Nov', val: 76 },
    { label: 'Dec', val: 96 },
  ];

  return (
    <div>
      <AdminPageHeader
        title="Studio Overview"
        subtitle="Real-time snapshot of your Rasoi Ghar culinary catalog, pantry orders, and multilingual community."
        action={
          <Link
            to="/admin/recipes/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm font-medium hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
          >
            <Plus className="w-4 h-4" /> New Recipe
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard icon={IndianRupee} label="Demo Order Revenue" value={formatPrice(revenue)} trend="+18.4%" accent />
        <StatCard icon={BookOpen} label="Published Recipes" value={recipes.length} trend="3 scripts" />
        <StatCard icon={Users} label="Registered Cooks" value={users.length} trend="+12%" />
        <StatCard icon={ShoppingBag} label="Total Orders" value={orders.length} trend={`${orders.filter((o) => o.status !== 'Delivered').length} active`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Monthly Chart */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#172B25]/8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-serif text-xl text-[#172B25]">Culinary Engagement</h2>
              <p className="text-xs text-[#7F9676]">Recipe saves & pantry activity (6-month sample)</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-[#E8EEE5] text-[#172B25] font-medium">
              Demo Metrics
            </span>
          </div>
          <div className="h-52 flex items-end justify-between gap-3 sm:gap-5 px-2">
            {barData.map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold text-[#172B25]">{b.val}</span>
                <div className="w-full max-w-[44px] bg-[#E8EEE5] rounded-t-xl overflow-hidden h-36 flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-[#172B25] to-[#7F9676] hover:from-[#B18432] hover:to-[#D2A34A] transition-all rounded-t-xl"
                    style={{ height: `${b.val}%` }}
                  />
                </div>
                <span className="text-xs text-[#525A52]">{b.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Queue */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#172B25]/8 flex flex-col justify-between gap-4">
          <h2 className="font-serif text-xl text-[#172B25]">Attention Needed</h2>
          <div className="space-y-3">
            <Link to="/admin/products" className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F5F1] hover:bg-[#E8EEE5] transition-colors">
              <div className="flex items-center gap-3">
                <Package className="w-5 h-5 text-[#B18432]" />
                <div>
                  <p className="text-sm font-semibold text-[#172B25]">Low Stock Pantry Items</p>
                  <p className="text-xs text-[#525A52]">{products.filter((p) => p.stock < 25).length} SKUs under 25 units</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7F9676]" />
            </Link>
            <Link to="/admin/reviews" className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F5F1] hover:bg-[#E8EEE5] transition-colors">
              <div className="flex items-center gap-3">
                <MessageSquareQuote className="w-5 h-5 text-[#B18432]" />
                <div>
                  <p className="text-sm font-semibold text-[#172B25]">Pending Recipe Reviews</p>
                  <p className="text-xs text-[#525A52]">{reviews.filter((r) => r.status === 'Pending').length} awaiting moderation</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7F9676]" />
            </Link>
            <Link to="/admin/queries" className="flex items-center justify-between p-3.5 rounded-xl bg-[#F3F5F1] hover:bg-[#E8EEE5] transition-colors">
              <div className="flex items-center gap-3">
                <MailQuestion className="w-5 h-5 text-[#B18432]" />
                <div>
                  <p className="text-sm font-semibold text-[#172B25]">Open Contact Queries</p>
                  <p className="text-xs text-[#525A52]">{openQueries} messages awaiting reply</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#7F9676]" />
            </Link>
          </div>
          <Link to="/admin/languages" className="text-xs font-semibold text-[#172B25] hover:text-[#B18432]">
            Manage EN / HI / GU Translations →
          </Link>
        </div>
      </div>

      {/* Recent Orders + Top Recipes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#172B25]/8 overflow-hidden">
          <div className="px-6 py-4 border-b border-[#172B25]/8 flex items-center justify-between">
            <h2 className="font-serif text-xl text-[#172B25]">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-[#B18432] hover:underline">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#F3F5F1] text-[11px] uppercase tracking-wider text-[#525A52]">
                <tr>
                  <th className="text-left px-5 py-3">Order</th>
                  <th className="text-left px-5 py-3">Customer</th>
                  <th className="text-left px-5 py-3">Date</th>
                  <th className="text-left px-5 py-3">Status</th>
                  <th className="text-right px-5 py-3">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#172B25]/6">
                {orders.slice(0, 5).map((o) => (
                  <tr key={o.id} className="hover:bg-[#F3F5F1]/60">
                    <td className="px-5 py-3.5 font-semibold text-[#172B25]">#{o.id}</td>
                    <td className="px-5 py-3.5 text-[#525A52]">{o.customer}</td>
                    <td className="px-5 py-3.5 text-[#525A52]">{formatDate(o.date)}</td>
                    <td className="px-5 py-3.5"><StatusBadge status={o.status} /></td>
                    <td className="px-5 py-3.5 text-right font-semibold text-[#172B25]">{formatPrice(o.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#172B25]/8 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl text-[#172B25]">Top Recipes</h2>
            <Link to="/admin/recipes" className="text-xs font-semibold text-[#B18432] hover:underline">
              Manage
            </Link>
          </div>
          <div className="space-y-3">
            {recipes.slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F3F5F1]">
                <img src={r.image} alt="" className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#172B25] truncate">{getLocalized(r.title, 'en')}</p>
                  <p className="text-xs text-[#7F9676]">{r.region} · {r.time} min</p>
                </div>
                <span className="text-xs font-semibold text-[#B18432]">★ {r.rating}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
