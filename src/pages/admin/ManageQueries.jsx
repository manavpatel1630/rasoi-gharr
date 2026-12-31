import { CheckCircle2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge } from '../../components/common/Badges';
import { formatDate } from '../../utils/formatters';

export default function ManageQueries() {
  const { queries, updateQueryStatus } = useData();
  const { showToast } = useToast();

  return (
    <div>
      <AdminPageHeader
        title="Manage Contact Queries"
        subtitle="Customer inquiries submitted via the public Contact Us page."
      />

      <div className="space-y-4">
        {queries.map((q) => (
          <div key={q.id} className="bg-white rounded-2xl p-6 border border-[#172B25]/8 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-serif text-xl text-[#172B25]">{q.subject}</h3>
                  <StatusBadge status={q.status} />
                </div>
                <p className="text-xs text-[#7F9676] mt-0.5">
                  From <strong className="text-[#172B25]">{q.name}</strong> ({q.email}) · {formatDate(q.date)}
                </p>
              </div>
              {q.status !== 'Replied' && (
                <button
                  onClick={() => { updateQueryStatus(q.id, 'Replied'); showToast('Marked query as replied'); }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#172B25] text-[#F5F0E6] text-xs font-semibold hover:bg-[#D2A34A] hover:text-[#172B25] transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mark Replied
                </button>
              )}
            </div>
            <p className="text-sm text-[#525A52] leading-relaxed bg-[#F3F5F1] p-4 rounded-xl">
              {q.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
