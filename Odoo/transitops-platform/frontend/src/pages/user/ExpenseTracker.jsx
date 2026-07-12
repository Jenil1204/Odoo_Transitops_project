import { useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

const ExpenseTracker = () => {
  const { completedTrips, expenseSummary } = useStore();

  const recentExpenses = useMemo(
    () => [...completedTrips].sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 5),
    [completedTrips]
  );

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">User finance</p>
          <h1 className="text-3xl font-semibold text-slate-900">Expense tracker</h1>
          <p className="mt-2 text-slate-500">Review recent costs, fuel spend, and the latest delivery expense summaries.</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="kpi-card">
          <div className="kpi-label">Fuel spend</div>
          <div className="kpi-value">{formatCurrency(expenseSummary.fuelCost)}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Maintenance spend</div>
          <div className="kpi-value">{formatCurrency(expenseSummary.maintenanceCost)}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Tolls</div>
          <div className="kpi-value">{formatCurrency(expenseSummary.tollCost)}</div>
        </div>
      </div>

      <div className="card-panel mt-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Recent expense entries</h2>
            <p className="text-sm text-slate-500">Latest completed trips with fuel and toll totals.</p>
          </div>
        </div>

        {recentExpenses.length ? (
          <div className="overflow-x-auto mt-6">
            <table className="table-horizontal w-full">
              <thead>
                <tr>
                  <th>Trip</th>
                  <th>Vehicle</th>
                  <th>Fuel</th>
                  <th>Toll</th>
                  <th>Total cost</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentExpenses.map((trip) => (
                  <tr key={trip.id}>
                    <td>{trip.id}</td>
                    <td>{trip.vehicleId}</td>
                    <td>{formatCurrency(trip.fuelCost)}</td>
                    <td>{formatCurrency(trip.tollCost || 0)}</td>
                    <td>{formatCurrency(trip.fuelCost + (trip.tollCost || 0) + (trip.maintenanceCost || 0))}</td>
                    <td>{new Date(trip.completedAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state mt-6">No expense data is available yet.</div>
        )}
      </div>
    </section>
  );
};

export default ExpenseTracker;
