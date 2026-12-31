import { Star } from 'lucide-react';

export function RatingStars({ rating = 4.8, count, dark = false, size = 'sm' }) {
  const starClass = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';
  return (
    <div className="inline-flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`${starClass} ${
              n <= Math.round(rating)
                ? 'fill-[#D2A34A] text-[#D2A34A]'
                : dark
                ? 'text-white/25'
                : 'text-[#252925]/20'
            }`}
          />
        ))}
      </div>
      <span className={`text-xs font-semibold ${dark ? 'text-[#F5F0E6]' : 'text-[#172B25]'}`}>
        {Number(rating).toFixed(1)}
      </span>
      {count !== undefined && (
        <span className={`text-xs ${dark ? 'text-[#A5B99C]' : 'text-[#525A52]'}`}>({count})</span>
      )}
    </div>
  );
}

export function StatusBadge({ status }) {
  const styles = {
    Active: 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]',
    Approved: 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]',
    Delivered: 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]',
    Replied: 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]',
    Shipped: 'bg-[#F5F0E6] text-[#172B25] border-[#D2A34A]/60',
    Processing: 'bg-amber-50 text-amber-800 border-amber-200',
    Pending: 'bg-amber-50 text-amber-800 border-amber-200',
    Open: 'bg-amber-50 text-amber-800 border-amber-200',
    Inactive: 'bg-stone-100 text-stone-600 border-stone-200',
    Hidden: 'bg-rose-50 text-rose-700 border-rose-200',
    'In Stock': 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]',
    'Out of Stock': 'bg-rose-50 text-rose-700 border-rose-200',
    Easy: 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]',
    Medium: 'bg-[#F5F0E6] text-[#B18432] border-[#D2A34A]/50',
    Hard: 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border whitespace-nowrap ${
        styles[status] || 'bg-[#E8EEE5] text-[#172B25] border-[#A5B99C]'
      }`}
    >
      {status}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl bg-white border border-[#172B25]/8">
      {Icon && (
        <div className="w-14 h-14 rounded-full bg-[#E8EEE5] text-[#172B25] flex items-center justify-center mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="font-serif text-2xl text-[#172B25] mb-2">{title}</h3>
      <p className="text-sm text-[#525A52] max-w-md mb-6 leading-relaxed">{description}</p>
      {action}
    </div>
  );
}
