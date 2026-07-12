import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import StatusBadge from '../../components/StatusBadge';

const MyTrips = () => {
  const { trips, drivers, vehicles } = useStore();

  const enrichedTrips = useMemo(
    () =>
      trips.map((trip) => ({
        ...trip,
        driver: drivers.find((item) => item.id === trip.driverId),
        vehicle: vehicles.find((item) => item.id === trip.vehicleId),
      })),
    [trips, drivers, vehicles]
  );

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Agent workbench</p>
          <h1 className="text-3xl font-semibold text-slate-900">My assigned trips</h1>
          <p className="mt-2 text-slate-500">Review your current trip assignments, status, and dispatch actions.</p>
        </div>
      </div>

      {enrichedTrips.length ? (
        <div className="grid gap-4">
          {enrichedTrips.map((trip) => (
            <div key={trip.id} className="trip-card">
              <div>
                <p className="text-sm uppercase tracking-[0.16em] text-slate-500">{trip.id}</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">{trip.vehicle?.model || trip.vehicleId}</h2>
                <p className="mt-1 text-sm text-slate-500">{trip.source} → {trip.destination}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="space-y-1">
                  <p className="text-sm text-slate-500">Driver</p>
                  <p className="font-semibold text-slate-900">{trip.driver?.name || 'Unassigned'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-slate-500">ETA</p>
                  <p className="font-semibold text-slate-900">{trip.eta}</p>
                </div>
                <StatusBadge status={trip.status} />
                <Link
                  className="primary-button"
                  to={`/agent/action?tripId=${trip.id}`}
                >
                  Manage trip
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="card-panel empty-state">You have no active trips assigned right now.</div>
      )}
    </section>
  );
};

export default MyTrips;
