import { useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency, formatFuelEfficiency } from '../../utils/formatters';
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';

const AnalyticsReports = () => {
  const { monthlyTrips, fuelTrend, expenseSummary, averageFuelEfficiency, totalOperationalCost } = useStore();

  const expenseData = useMemo(
    () => [
      { label: 'Fuel', value: expenseSummary.fuelCost },
      { label: 'Maintenance', value: expenseSummary.maintenanceCost },
      { label: 'Toll', value: expenseSummary.tollCost },
    ],
    [expenseSummary]
  );

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">User analytics</p>
          <h1 className="text-3xl font-semibold text-slate-900">Operational insights</h1>
          <p className="mt-2 text-slate-500">Review spending, route efficiency, and delivery velocity for your fleet.</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="kpi-card">
          <div className="kpi-label">Total spent</div>
          <div className="kpi-value">{formatCurrency(totalOperationalCost)}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Fuel efficiency</div>
          <div className="kpi-value">{formatFuelEfficiency(averageFuelEfficiency)}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Trip volume</div>
          <div className="kpi-value">{monthlyTrips.reduce((sum, item) => sum + item.trips, 0)}</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 mt-6">
        <div className="card-panel h-96">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900">Trip pace</h2>
            <p className="text-sm text-slate-500">Trips scheduled over the last six months.</p>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={monthlyTrips} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="analyticsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0.08} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="trips" stroke="#0EA5E9" fill="url(#analyticsGradient)" strokeWidth={3} />
              <XAxis dataKey="month" tick={{ fill: '#64748b' }} />
              <Tooltip formatter={(value) => [value, 'Trips']} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card-panel h-96">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900">Expense mix</h2>
            <p className="text-sm text-slate-500">Cost distribution for tracked trips.</p>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={expenseData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <XAxis dataKey="label" tick={{ fill: '#64748b' }} />
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Bar dataKey="value">
                {expenseData.map((entry) => (
                  <Cell key={entry.label} fill={entry.label === 'Fuel' ? '#0EA5E9' : entry.label === 'Maintenance' ? '#22C55E' : '#F97316'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsReports;
