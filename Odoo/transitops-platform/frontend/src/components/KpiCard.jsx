const KpiCard = ({ label, value, note, accent = 'default', icon: Icon, trend }) => {
  const accentClasses = {
    default: 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700',
    highlight: 'bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0 shadow-lg',
    success: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0 shadow-lg',
    warning: 'bg-gradient-to-br from-amber-500 to-orange-600 text-white border-0 shadow-lg',
    danger: 'bg-gradient-to-br from-red-500 to-rose-600 text-white border-0 shadow-lg',
  };

  const isGradient = accent !== 'default';

  return (
    <div className={`kpi-card ${accentClasses[accent]} cursor-default rounded-[18px] p-6 hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-600`}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className={`kpi-label ${isGradient ? 'text-white/80' : ''}`}>{label}</p>
        </div>
        {Icon && (
          <div className={`p-2 rounded-lg ${isGradient ? 'bg-white/20' : 'bg-slate-100 dark:bg-slate-700'}`}>
            <Icon className={`h-5 w-5 ${isGradient ? 'text-white' : 'text-slate-600 dark:text-slate-300'}`} />
          </div>
        )}
      </div>
      <div className="flex items-end justify-between gap-2">
        <div>
          <p className={`kpi-value ${isGradient ? 'text-white' : 'text-slate-900 dark:text-white'}`}>{value}</p>
          {note && <p className={`kpi-note text-xs mt-1 ${isGradient ? 'text-white/70' : 'text-slate-500 dark:text-slate-400'}`}>{note}</p>}
        </div>
        {trend && (
          <div className={`text-xs font-semibold px-2 py-1 rounded ${
            trend.positive 
              ? `${isGradient ? 'bg-white/20' : 'bg-emerald-100 dark:bg-emerald-900/30'} ${isGradient ? 'text-white' : 'text-emerald-700 dark:text-emerald-300'}`
              : `${isGradient ? 'bg-white/20' : 'bg-red-100 dark:bg-red-900/30'} ${isGradient ? 'text-white' : 'text-red-700 dark:text-red-300'}`
          }`}>
            {trend.positive ? '↑' : '↓'} {trend.value}%
          </div>
        )}
      </div>
    </div>
  );
};

export default KpiCard;
