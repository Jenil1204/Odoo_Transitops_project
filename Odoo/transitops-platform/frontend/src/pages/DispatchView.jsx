import { useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import StatusBadge from '../components/StatusBadge';

const DispatchView = () => {
  const { availableVehicles, availableDrivers, createTrip } = useStore();
  const [form, setForm] = useState({ vehicleId: '', driverId: '', payloadKg: '' });
  const [error, setError] = useState('');

  const selectedVehicle = useMemo(
    () => availableVehicles.find((vehicle) => vehicle.id === form.vehicleId),
    [availableVehicles, form.vehicleId]
  );

  const payloadValue = Number(form.payloadKg);
  const isValidPayload = selectedVehicle ? payloadValue <= selectedVehicle.maxCapacity && payloadValue > 0 : false;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedVehicle) {
      setError('Select an available vehicle.');
      return;
    }
    if (!form.driverId) {
      setError('Select an available driver.');
      return;
    }
    if (!isValidPayload) {
      setError('Cargo exceeds vehicle capacity or is invalid.');
      return;
    }
    createTrip({ vehicleId: form.vehicleId, driverId: form.driverId, payloadKg: payloadValue });
    setForm({ vehicleId: '', driverId: '', payloadKg: '' });
    setError('');
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Dispatch control</p>
          <h1>Create new trip</h1>
        </div>
      </div>

      <div className="card-panel">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Vehicle
            <select value={form.vehicleId} onChange={(e) => setForm({ ...form, vehicleId: e.target.value })} required>
              <option value="">Select vehicle</option>
              {availableVehicles.map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.id} — capacity {vehicle.maxCapacity} kg
                </option>
              ))}
            </select>
          </label>

          <label>
            Driver
            <select value={form.driverId} onChange={(e) => setForm({ ...form, driverId: e.target.value })} required>
              <option value="">Select driver</option>
              {availableDrivers.map((driver) => (
                <option key={driver.id} value={driver.id}>
                  {driver.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Cargo weight (kg)
            <input
              type="number"
              value={form.payloadKg}
              onChange={(e) => setForm({ ...form, payloadKg: e.target.value })}
              placeholder="450"
              required
            />
          </label>

          {selectedVehicle ? (
            <div className="hint-row">
              {isValidPayload ? (
                <span className="hint-success">Payload is within capacity.</span>
              ) : (
                <span className="hint-error">Capacity exceeded: max {selectedVehicle.maxCapacity} kg.</span>
              )}
            </div>
          ) : null}

          {error ? <div className="form-error">{error}</div> : null}
          <button className="primary-button" disabled={!isValidPayload || !form.driverId} type="submit">
            Dispatch trip
          </button>
        </form>
      </div>

      <div className="table-card">
        <h2>Available dispatch assets</h2>
        <div className="status-grid">
          {availableVehicles.map((vehicle) => (
            <div key={vehicle.id} className="status-card">
              <div>
                <strong>{vehicle.id}</strong>
                <p>Capacity {vehicle.maxCapacity} kg</p>
              </div>
              <StatusBadge status={vehicle.status} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DispatchView;
