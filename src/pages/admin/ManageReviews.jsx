import { Check, EyeOff, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { AdminPageHeader } from '../../components/admin/AdminUI';
import { StatusBadge, RatingStars } from '../../components/common/Badges';
import { formatDate } from '../../utils/formatters';

export default function ManageReviews() {
  const { reviews, updateReviewStatus, deleteReview } = useData();
  const { showToast } = useToast();

  return (
    <div>
      <AdminPageHeader
        title="Manage Reviews"
        subtitle="Moderate community kitchen reflections before featuring them across recipes."
      />

      <div className="space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="bg-white rounded-2xl p-5 border border-[#172B25]/8 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="font-semibold text-[#172B25]">{rev.author}</span>
                <span className="text-xs text-[#7F9676]">on {rev.recipeTitle} · {formatDate(rev.date)}</span>
                <StatusBadge status={rev.status} />
              </div>
              <RatingStars rating={rev.rating} />
              <p className="text-sm text-[#525A52] mt-2 leading-relaxed">{rev.comment}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => { updateReviewStatus(rev.id, 'Approved'); showToast('Review approved'); }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#E8EEE5] text-[#172B25] text-xs font-semibold hover:bg-[#172B25] hover:text-[#F5F0E6] transition-colors"
              >
                <Check className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                onClick={() => { updateReviewStatus(rev.id, 'Hidden'); showToast('Review hidden', 'info'); }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 text-xs font-semibold"
              >
                <EyeOff className="w-3.5 h-3.5" /> Hide
              </button>
              <button
                onClick={() => { deleteReview(rev.id); showToast('Review deleted', 'info'); }}
                className="p-2 rounded-full text-rose-600 hover:bg-rose-50"
                aria-label="Delete review"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
