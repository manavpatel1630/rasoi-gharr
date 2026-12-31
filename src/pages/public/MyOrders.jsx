import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { PageTransition, SectionHeader } from '../../components/common/UIComponents';
import { StatusBadge, EmptyState } from '../../components/common/Badges';
import { formatPrice, formatDate } from '../../utils/formatters';

export default function MyOrders() {
  const { orders } = useData();

  return (
    <PageTransition>
      <section className="bg-[#172B25] text-[#F5F0E6] py-14 rg-grain">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Order History"
            title="My Orders"
            subtitle="Track your single-origin spices, ghee, and pantry provisions from our Ahmedabad studio."
            dark
          />
        </div>
      </section>

      <section className="py-12 lg:py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {orders.length === 0 ? (
          <EmptyState
            icon={Package}
            title="No orders yet"
            description="Once you place a pantry order, its dispatch status will appear right here."
            action={
              <Link to="/shop" className="px-6 py-2.5 rounded-full bg-[#172B25] text-[#F5F0E6] text-sm">
                Visit Pantry Shop
              </Link>
            }
          />
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-6 border border-[#172B25]/8 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#172B25]/8">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#7F9676] font-semibold">
                      Order #{order.id}
                    </p>
                    <p className="text-sm text-[#525A52] mt-0.5">
                      Placed on {formatDate(order.date)} · {order.paymentMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={order.status} />
                    <span className="font-serif text-2xl text-[#172B25]">{formatPrice(order.total)}</span>
                  </div>
                </div>

                <ul className="py-4 space-y-2">
                  {order.items.map((item, i) => (
                    <li key={i} className="flex items-center justify-between text-sm">
                      <span className="text-[#172B25]">
                        {item.qty} × {item.name}
                      </span>
                      <span className="text-[#525A52]">{formatPrice(item.price * item.qty)}</span>
                    </li>
                  ))}
                </ul>

                <p className="pt-3 border-t border-[#172B25]/8 text-xs text-[#7F9676]">
                  Delivering to: <span className="text-[#252925]">{order.address}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </PageTransition>
  );
}
