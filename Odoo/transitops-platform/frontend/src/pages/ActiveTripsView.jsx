import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import Modal from '../components/Modal';
import StatusBadge from '../components/StatusBadge';

const ActiveTripsView = () => {
  const { activeTrips, vehicles, drivers, completeTrip, cancelTrip } = useStore();
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [completionData, setCompletionData] = useState({ finalOdometer: '', fuelConsumed: '', fuelCost: '' });
  const [error, setError] = useState('');

  const tripVehicle = selectedTrip ? vehicles.find((vehicle) => vehicle.id === selectedTrip.vehicleId) : null;

  const handleComplete = () => {
    if (!selectedTrip || !tripVehicle) return;
    const finalOdometer = Number(completionData.finalOdometer);
    const fuelConsumed = Number(completionData.fuelConsumed);
    const fuelCost = Number(completionData.fuelCost);

    if (finalOdometer <= selectedTrip.startOdometer) {
      setError('Final odometer must be higher than start odometer.');
      return;
    }
    if (fuelConsumed <= 0 || fuelCost < 0) {
      setError('Enter a valid fuel amount and cost.');
      return;
    }

    const result = completeTrip({ tripId: selectedTrip.id, finalOdometer, fuelLiters: fuelConsumed, fuelCost });
    if (result.error) { setError(result.error); return; }
    setSelectedTrip(null);
    setCompletionData({ finalOdometer: '', fuelConsumed: '', fuelCost: '' });
    setError('');
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Trip tracking</p>
          <h1>Active trips</h1>
        </div>
      </div>

      <div className="table-card">
        {activeTrips.length ? (
          <div className="trip-grid">
            {activeTrips.map((trip) => {
              const vehicle = vehicles.find((item) => item.id === trip.vehicleId);
              const driver = drivers.find((item) => item.id === trip.driverId);
              return (
                <div key={trip.id} className="trip-card">
                  <div>
                    <h3>{trip.id}</h3>
                    <p>{vehicle?.id} — {vehicle?.model}</p>
                    <p>Driver: {driver?.name}</p>
                    <p>Start odometer: {trip.startOdometer} km</p>
                  </div>
                  <div>
                    <StatusBadge status={trip.status} />
                    <button className="secondary-button" onClick={() => setSelectedTrip(trip)}>
                      Complete trip
                    </button>
                    <button className="secondary-button" onClick={() => cancelTrip(trip.id)}>
                      Cancel trip
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="empty-state">No active trips currently in progress.</p>
        )}
      </div>

      {selectedTrip ? (
        <Modal title="Complete trip" onClose={() => setSelectedTrip(null)}>
          <div className="form-grid">
            <label>
              Final odometer
              <input
                type="number"
                value={completionData.finalOdometer}
                onChange={(e) => setCompletionData({ ...completionData, finalOdometer: e.target.value })}
                placeholder="28720"
              />
            </label>
            <label>
              Fuel consumed (L)
              <input
                type="number"
                value={completionData.fuelConsumed}
                onChange={(e) => setCompletionData({ ...completionData, fuelConsumed: e.target.value })}
                placeholder="85"
              />
            </label>
            <label>
              Fuel cost
              <input
                type="number"
                value={completionData.fuelCost}
                onChange={(e) => setCompletionData({ ...completionData, fuelCost: e.target.value })}
                placeholder="150"
              />
            </label>
          </div>
          {error ? <div className="form-error">{error}</div> : null}
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setSelectedTrip(null)}>
              Cancel
            </button>
            <button className="primary-button" onClick={handleComplete}>
              Confirm completion
            </button>
          </div>
        </Modal>
      ) : null}
    </section>
  );
};

export default ActiveTripsView;
