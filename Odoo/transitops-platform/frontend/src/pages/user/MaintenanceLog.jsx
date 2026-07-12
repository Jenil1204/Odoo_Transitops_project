import { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

const MaintenanceLog = () => {
  const { maintenanceLogs, vehicles, logMaintenance, closeMaintenance } = useStore();
  const [form, setForm] = useState({ vehicleId: vehicles[0]?.id || '', note: '', maintenanceCost: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.vehicleId || !form.note || !form.maintenanceCost) {
      setStatus('Please complete all fields.');
      return;
    }

    const result = logMaintenance({
      vehicleId: form.vehicleId,
      note: form.note,
      maintenanceCost: Number(form.maintenanceCost),
    });
    if (result.error) { setStatus(result.error); return; }
    setStatus('Maintenance log created successfully.');
    setForm({ vehicleId: vehicles[0]?.id || '', note: '', maintenanceCost: '' });
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">User operations</p>
          <h1 className="text-3xl font-semibold text-slate-900">Maintenance log</h1>
          <p className="mt-2 text-slate-500">Record service events and keep vehicles on schedule for inspection.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div className="card-panel">
          <h2 className="text-xl font-semibold text-slate-900">Recent maintenance</h2>
          <div className="mt-5 space-y-4">
            {maintenanceLogs.length ? (
              maintenanceLogs.map((log) => (
                <div key={log.id} className="rounded-3xl bg-slate-50 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{log.vehicleId}</p>
                      <p className="text-sm text-slate-500">{new Date(log.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center gap-2"><span className="text-sm font-semibold text-slate-700">{formatCurrency(log.maintenanceCost)}</span>{log.status === 'Open' && <button className="secondary-button" onClick={() => { const result = closeMaintenance(log.id); setStatus(result.error || 'Maintenance closed and vehicle returned to Available.'); }}>Close</button>}</div>
                  </div>
                  <p className="mt-3 text-slate-600">{log.note}</p>
                </div>
              ))
            ) : (
              <div className="empty-state">No maintenance events have been logged yet.</div>
            )}
          </div>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold text-slate-900">Log new service</h2>
          <form className="form-grid mt-5" onSubmit={handleSubmit}>
            <label>
              Vehicle
              <select value={form.vehicleId} onChange={(event) => setForm({ ...form, vehicleId: event.target.value })} required>
                {vehicles.filter((vehicle) => vehicle.status !== 'Retired').map((vehicle) => (
                  <option value={vehicle.id} key={vehicle.id}>{vehicle.model} ({vehicle.id})</option>
                ))}
              </select>
            </label>
            <label>
              Service note
              <textarea
                value={form.note}
                onChange={(event) => setForm({ ...form, note: event.target.value })}
                placeholder="Brake inspection and fluid flush"
                required
              />
            </label>
            <label>
              Cost (USD)
              <input
                type="number"
                value={form.maintenanceCost}
                onChange={(event) => setForm({ ...form, maintenanceCost: event.target.value })}
                min="0"
                placeholder="520"
                required
              />
            </label>
            {status ? <div className="form-error">{status}</div> : null}
            <button className="primary-button" type="submit">Save maintenance</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default MaintenanceLog;
