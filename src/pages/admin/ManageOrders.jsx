import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';
import { formatPrice, formatDate } from '../../utils/formatters';

export default function ManageOrders() {
  const { orders, updateOrderStatus } = useData();
  const { showToast } = useToast();

  return (
    <div>
      <AdminPageHeader
        title="Manage Orders"
        subtitle="Track pantry dispatches and update fulfillment status across demo customer orders."
      />

      <div className="bg-white rounded-2xl border border-[#172B25]/8 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-[#F3F5F1] text-[11px] uppercase tracking-wider text-[#525A52]">
            <tr>
              <th className="text-left px-5 py-3">Order ID</th>
              <th className="text-left px-5 py-3">Customer</th>
              <th className="text-left px-5 py-3">Items</th>
              <th className="text-left px-5 py-3">Date</th>
              <th className="text-left px-5 py-3">Total</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-right px-5 py-3">Update</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#172B25]/6">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-[#F3F5F1]/60">
                <td className="px-5 py-3.5 font-semibold text-[#172B25]">#{o.id}</td>
                <td className="px-5 py-3.5">
                  <p className="font-medium text-[#172B25]">{o.customer}</p>
                  <p className="text-xs text-[#7F9676]">{o.email}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-[#525A52] max-w-[200px] truncate">
                  {o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                </td>
                <td className="px-5 py-3.5 text-[#525A52]">{formatDate(o.date)}</td>
                <td className="px-5 py-3.5 font-semibold text-[#172B25]">{formatPrice(o.total)}</td>
                <td className="px-5 py-3.5"><StatusBadge status={o.status} /></td>
                <td className="px-5 py-3.5 text-right">
                  <select
                    value={o.status}
                    onChange={(e) => {
                      updateOrderStatus(o.id, e.target.value);
                      showToast(`Order #${o.id} → ${e.target.value}`);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-[#F3F5F1] border border-[#172B25]/15 text-xs font-medium"
                  >
                    <option>Pending</option>
                    <option>Processing</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
