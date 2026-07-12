import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const TripScheduler = () => {
  const navigate = useNavigate();
  const { availableVehicles, availableDrivers, createTrip } = useStore();
  const [form, setForm] = useState({ vehicleId: '', driverId: '', payloadKg: '', source: 'Warehouse A', destination: 'Retail Hub' });
  const [message, setMessage] = useState('');

  const canSubmit = useMemo(
    () => form.vehicleId && form.driverId && form.payloadKg,
    [form]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) {
      setMessage('Please select a vehicle, driver, and payload.');
      return;
    }

    createTrip({
      vehicleId: form.vehicleId,
      driverId: form.driverId,
      payloadKg: Number(form.payloadKg),
      source: form.source,
      destination: form.destination,
    });
    setMessage('Trip scheduled successfully.');
    setTimeout(() => navigate('/user/active-trips'), 400);
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">User tools</p>
          <h1 className="text-3xl font-semibold text-slate-900">Schedule a new delivery</h1>
          <p className="mt-2 text-slate-500">Plan a route, assign a vehicle, and dispatch the driver in one workflow.</p>
        </div>
      </div>

      <div className="card-panel max-w-3xl">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Vehicle
            <select value={form.vehicleId} onChange={(event) => setForm({ ...form, vehicleId: event.target.value })} required>
              <option value="">Select vehicle</option>
              {availableVehicles.map((vehicle) => (
                <option value={vehicle.id} key={vehicle.id}>{`${vehicle.model} (${vehicle.id})`}</option>
              ))}
            </select>
          </label>

          <label>
            Driver
            <select value={form.driverId} onChange={(event) => setForm({ ...form, driverId: event.target.value })} required>
              <option value="">Select driver</option>
              {availableDrivers.map((driver) => (
                <option value={driver.id} key={driver.id}>{driver.name}</option>
              ))}
            </select>
          </label>

          <label>
            Payload (kg)
            <input
              type="number"
              value={form.payloadKg}
              onChange={(event) => setForm({ ...form, payloadKg: event.target.value })}
              min="1"
              placeholder="420"
              required
            />
          </label>

          <label>
            Pickup location
            <input
              value={form.source}
              onChange={(event) => setForm({ ...form, source: event.target.value })}
              placeholder="Warehouse A"
            />
          </label>

          <label>
            Delivery destination
            <input
              value={form.destination}
              onChange={(event) => setForm({ ...form, destination: event.target.value })}
              placeholder="Retail Hub"
            />
          </label>

          {message ? <div className="form-error">{message}</div> : null}
          <button className="primary-button" type="submit">Schedule trip</button>
        </form>
      </div>
    </section>
  );
};

export default TripScheduler;
