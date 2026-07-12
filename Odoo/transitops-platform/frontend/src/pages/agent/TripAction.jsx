import { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import StatusBadge from '../../components/StatusBadge';

const TripAction = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const tripId = query.get('tripId');
  const { trips, drivers, vehicles } = useStore();

  const trip = useMemo(() => {
    const found = trips.find((item) => item.id === tripId);
    if (!found) return null;
    return {
      ...found,
      driver: drivers.find((item) => item.id === found.driverId),
      vehicle: vehicles.find((item) => item.id === found.vehicleId),
    };
  }, [tripId, trips, drivers, vehicles]);

  if (!trip) {
    return (
      <section className="page-shell">
        <div className="page-header">
          <div>
            <p className="eyebrow">Agent action</p>
            <h1 className="text-3xl font-semibold text-slate-900">No trip selected</h1>
            <p className="mt-2 text-slate-500">Choose a trip from your active list to manage completion or update status.</p>
          </div>
        </div>
        <div className="card-panel empty-state">
          <Link className="primary-button" to="/agent">View active trips</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Agent action</p>
          <h1 className="text-3xl font-semibold text-slate-900">Manage trip {trip.id}</h1>
          <p className="mt-2 text-slate-500">Complete the delivery, confirm fuel details, or review route information.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="card-panel">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-500">Vehicle</p>
              <p className="text-xl font-semibold text-slate-900">{trip.vehicle?.model || trip.vehicleId}</p>
            </div>
            <StatusBadge status={trip.status} />
          </div>

          <div className="mt-6 grid gap-4">
            <div>
              <p className="text-sm text-slate-500">Driver</p>
              <p className="text-lg font-semibold text-slate-900">{trip.driver?.name || 'Unassigned'}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Route</p>
              <p className="text-lg text-slate-900">{trip.source} → {trip.destination}</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Payload</p>
              <p className="text-lg text-slate-900">{trip.payloadKg} kg</p>
            </div>
            <div>
              <p className="text-sm text-slate-500">ETA</p>
              <p className="text-lg text-slate-900">{trip.eta}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Progress</p>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-sky-600" style={{ width: `${trip.progress}%` }} />
              </div>
              <p className="mt-2 text-sm text-slate-700">{trip.progress}% complete</p>
            </div>
          </div>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold text-slate-900">Next action</h2>
          <p className="mt-2 text-sm text-slate-500">When the delivery is complete, log fuel and trip metrics.</p>
          <div className="mt-6 flex flex-col gap-4">
            <Link className="primary-button" to={`/agent/fuel-log?tripId=${trip.id}`}>Log fuel & complete trip</Link>
            <Link className="secondary-button" to="/agent">Back to trips</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TripAction;
