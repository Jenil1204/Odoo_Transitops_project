import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import StatusBadge from '../components/StatusBadge';

const emptyForm = { vehicleId: '', driverId: '', source: '', destination: '', payloadKg: '', plannedDistance: '', revenue: '' };

const DispatchView = () => {
  const { availableVehicles, availableDrivers, pendingTrips, vehicles, drivers, createTrip, dispatchTrip, cancelTrip } = useStore();
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState('');
  const selectedVehicle = useMemo(() => availableVehicles.find((vehicle) => vehicle.id === form.vehicleId), [availableVehicles, form.vehicleId]);
  const payload = Number(form.payloadKg);
  const isValidPayload = selectedVehicle && payload > 0 && payload <= selectedVehicle.maxCapacity;

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const handleCreate = (event) => {
    event.preventDefault();
    if (!form.source || !form.destination || !form.plannedDistance) return setMessage('Source, destination, and planned distance are required.');
    const result = createTrip(form);
    if (result.error) return setMessage(result.error);
    setForm(emptyForm);
    setMessage(`Draft ${result.trip.id} created. Dispatch it when the vehicle is ready.`);
  };
  const handleDispatch = (id) => { const result = dispatchTrip(id); setMessage(result.error || 'Trip dispatched. Vehicle and driver are now On Trip.'); };
  const handleCancel = (id) => { const result = cancelTrip(id); setMessage(result.error || 'Trip cancelled.'); };

  return <section className="page-shell">
    <div className="page-header"><div><p className="eyebrow">Trip management</p><h1>Create and dispatch trips</h1><p className="mt-2 text-slate-500">Only available vehicles and drivers with active licenses can be selected.</p></div></div>
    <div className="card-panel"><form className="form-grid" onSubmit={handleCreate}>
      <label>Source<input value={form.source} onChange={(e) => update('source', e.target.value)} placeholder="Warehouse A" required /></label>
      <label>Destination<input value={form.destination} onChange={(e) => update('destination', e.target.value)} placeholder="Retail Hub" required /></label>
      <label>Available vehicle<select value={form.vehicleId} onChange={(e) => update('vehicleId', e.target.value)} required><option value="">Select vehicle</option>{availableVehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.registrationNumber} — {vehicle.model} ({vehicle.maxCapacity} kg)</option>)}</select></label>
      <label>Available driver<select value={form.driverId} onChange={(e) => update('driverId', e.target.value)} required><option value="">Select driver</option>{availableDrivers.map((driver) => <option key={driver.id} value={driver.id}>{driver.name} — {driver.license}</option>)}</select></label>
      <label>Cargo weight (kg)<input type="number" min="1" value={form.payloadKg} onChange={(e) => update('payloadKg', e.target.value)} required /></label>
      <label>Planned distance (km)<input type="number" min="1" value={form.plannedDistance} onChange={(e) => update('plannedDistance', e.target.value)} required /></label>
      <label>Expected revenue<input type="number" min="0" value={form.revenue} onChange={(e) => update('revenue', e.target.value)} /></label>
      {selectedVehicle && <div className={`hint-row ${isValidPayload ? '' : 'bg-rose-50'}`}>{isValidPayload ? <span className="hint-success">Cargo is within the {selectedVehicle.maxCapacity} kg capacity.</span> : <span className="hint-error">Cargo must not exceed {selectedVehicle.maxCapacity} kg.</span>}</div>}
      {message && <div className="form-error">{message}</div>}
      <button className="primary-button" disabled={!isValidPayload || !form.driverId} type="submit">Create draft trip</button>
    </form></div>
    <div className="table-card"><div className="flex items-center justify-between gap-4"><div><h2>Pending trips</h2><p className="text-sm text-slate-500">Draft trips can be dispatched or cancelled.</p></div><span className="text-sm text-slate-500">{pendingTrips.length} pending</span></div>
      {pendingTrips.length ? <div className="mt-5 overflow-x-auto"><table className="table-horizontal"><thead><tr><th>Route</th><th>Vehicle</th><th>Driver</th><th>Load</th><th>Status</th><th>Actions</th></tr></thead><tbody>{pendingTrips.map((trip) => { const vehicle = vehicles.find((item) => item.id === trip.vehicleId); const driver = drivers.find((item) => item.id === trip.driverId); return <tr key={trip.id}><td>{trip.source} → {trip.destination}</td><td>{vehicle?.registrationNumber}</td><td>{driver?.name}</td><td>{trip.payloadKg} kg</td><td><StatusBadge status={trip.status} /></td><td className="flex gap-2"><button className="primary-button" onClick={() => handleDispatch(trip.id)}>Dispatch</button><button className="secondary-button" onClick={() => handleCancel(trip.id)}>Cancel</button></td></tr>; })}</tbody></table></div> : <p className="empty-state">No draft trips.</p>}
    </div>
  </section>;
};

export default DispatchView;
