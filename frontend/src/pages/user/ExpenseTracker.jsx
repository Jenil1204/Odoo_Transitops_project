import { useMemo, useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

const ExpenseTracker = () => {
  const { completedTrips, expenseSummary, vehicles, addFuelLog, addExpense } = useStore();
  const [entry, setEntry] = useState({ kind: 'fuel', vehicleId: '', liters: '', cost: '', category: 'Toll', amount: '', description: '' });
  const [message, setMessage] = useState('');

  const recentExpenses = useMemo(
    () => [...completedTrips].sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)).slice(0, 5),
    [completedTrips]
  );
  const submitEntry = (event) => {
    event.preventDefault();
    const result = entry.kind === 'fuel' ? addFuelLog({ vehicleId: entry.vehicleId, liters: entry.liters, cost: entry.cost }) : addExpense({ vehicleId: entry.vehicleId, category: entry.category, amount: entry.amount, description: entry.description });
    setMessage(result.error || 'Expense entry recorded.');
    if (!result.error) setEntry({ kind: 'fuel', vehicleId: '', liters: '', cost: '', category: 'Toll', amount: '', description: '' });
  };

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

      <div className="card-panel mt-6"><h2 className="text-lg font-semibold text-slate-900">Record fuel or expense</h2><form className="form-grid mt-4" onSubmit={submitEntry}>
        <label>Entry type<select value={entry.kind} onChange={(e) => setEntry({ ...entry, kind: e.target.value })}><option value="fuel">Fuel log</option><option value="expense">Expense</option></select></label>
        <label>Vehicle<select value={entry.vehicleId} onChange={(e) => setEntry({ ...entry, vehicleId: e.target.value })} required><option value="">Select vehicle</option>{vehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.registrationNumber}</option>)}</select></label>
        {entry.kind === 'fuel' ? <><label>Liters<input type="number" min="0.01" value={entry.liters} onChange={(e) => setEntry({ ...entry, liters: e.target.value })} required /></label><label>Fuel cost<input type="number" min="0" value={entry.cost} onChange={(e) => setEntry({ ...entry, cost: e.target.value })} required /></label></> : <><label>Category<select value={entry.category} onChange={(e) => setEntry({ ...entry, category: e.target.value })}><option>Toll</option><option>Maintenance</option><option>Parking</option><option>Other</option></select></label><label>Amount<input type="number" min="0" value={entry.amount} onChange={(e) => setEntry({ ...entry, amount: e.target.value })} required /></label><label>Description<input value={entry.description} onChange={(e) => setEntry({ ...entry, description: e.target.value })} /></label></>}
        {message && <div className="form-error">{message}</div>}<button className="primary-button" type="submit">Record entry</button>
      </form></div>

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
