import { useState, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const FuelLogForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const tripId = query.get('tripId');
  const { trips, completeTrip, drivers, vehicles } = useStore();

  const trip = useMemo(() => {
    const found = trips.find((item) => item.id === tripId);
    if (!found) return null;
    return {
      ...found,
      driver: drivers.find((item) => item.id === found.driverId),
      vehicle: vehicles.find((item) => item.id === found.vehicleId),
    };
  }, [tripId, trips, drivers, vehicles]);

  const [form, setForm] = useState({ finalOdometer: trip?.startOdometer || 0, fuelConsumed: '', fuelCost: '', tollCost: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!trip) return;
    if (!form.finalOdometer || !form.fuelConsumed || !form.fuelCost) {
      setError('Final odometer, fuel consumed, and fuel cost are required.');
      return;
    }
    if (form.finalOdometer <= trip.startOdometer) {
      setError('Final odometer must be higher than the start odometer.');
      return;
    }

    completeTrip({
      tripId: trip.id,
      finalOdometer: Number(form.finalOdometer),
      fuelConsumed: Number(form.fuelConsumed),
      fuelCost: Number(form.fuelCost),
      tollCost: Number(form.tollCost) || 0,
    });

    navigate('/agent');
  };

  if (!trip) {
    return (
      <section className="page-shell">
        <div className="card-panel empty-state">
          <p className="text-slate-600">No trip selected for fuel logging.</p>
          <button className="primary-button" type="button" onClick={() => navigate('/agent')}>Back to trips</button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Fuel log</p>
          <h1 className="text-3xl font-semibold text-slate-900">Complete trip {trip.id}</h1>
          <p className="mt-2 text-slate-500">Record fuel usage and finalize the delivery for this assignment.</p>
        </div>
      </div>

      <div className="card-panel max-w-3xl">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Vehicle
            <input value={trip.vehicle?.model || trip.vehicleId} disabled />
          </label>
          <label>
            Driver
            <input value={trip.driver?.name || trip.driverId} disabled />
          </label>
          <label>
            Start odometer
            <input value={trip.startOdometer} disabled />
          </label>
          <label>
            Final odometer
            <input
              type="number"
              value={form.finalOdometer}
              onChange={(event) => setForm({ ...form, finalOdometer: event.target.value })}
              min={trip.startOdometer + 1}
              required
            />
          </label>
          <label>
            Fuel consumed (liters)
            <input
              type="number"
              value={form.fuelConsumed}
              onChange={(event) => setForm({ ...form, fuelConsumed: event.target.value })}
              min="0"
              step="0.1"
              required
            />
          </label>
          <label>
            Fuel cost (USD)
            <input
              type="number"
              value={form.fuelCost}
              onChange={(event) => setForm({ ...form, fuelCost: event.target.value })}
              min="0"
              step="0.01"
              required
            />
          </label>
          <label>
            Toll cost (USD)
            <input
              type="number"
              value={form.tollCost}
              onChange={(event) => setForm({ ...form, tollCost: event.target.value })}
              min="0"
              step="0.01"
            />
          </label>
          {error ? <div className="form-error">{error}</div> : null}
          <button className="primary-button" type="submit">Finalize delivery</button>
        </form>
      </div>
    </section>
  );
};

export default FuelLogForm;
