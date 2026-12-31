export function AdminPageHeader({ title, subtitle, action }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl text-[#172B25]">{title}</h1>
        {subtitle && <p className="text-sm text-[#525A52] mt-1">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, trend, accent = false }) {
  return (
    <div
      className={`rounded-2xl p-5 border transition-shadow hover:shadow-md ${
        accent
          ? 'bg-[#172B25] text-[#F5F0E6] border-[#172B25]'
          : 'bg-white text-[#172B25] border-[#172B25]/8'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span
          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
            accent ? 'bg-[#D2A34A] text-[#172B25]' : 'bg-[#E8EEE5] text-[#172B25]'
          }`}
        >
          <Icon className="w-5 h-5" />
        </span>
        {trend && (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              accent ? 'bg-white/10 text-[#D2A34A]' : 'bg-[#E8EEE5] text-[#172B25]'
            }`}
          >
            {trend}
          </span>
        )}
      </div>
      <p className={`text-xs uppercase tracking-wider ${accent ? 'text-[#A5B99C]' : 'text-[#7F9676]'}`}>
        {label}
      </p>
      <p className="font-serif text-3xl mt-1">{value}</p>
    </div>
  );
}
