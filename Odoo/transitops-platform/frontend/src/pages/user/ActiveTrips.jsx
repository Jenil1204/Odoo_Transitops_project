import { useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import StatusBadge from '../../components/StatusBadge';

const ActiveTrips = () => {
  const { trips, drivers, vehicles } = useStore();

  const enhancedTrips = useMemo(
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
          <p className="eyebrow">Active fleet</p>
          <h1 className="text-3xl font-semibold text-slate-900">Current active trips</h1>
          <p className="mt-2 text-slate-500">Monitor locations, drivers, and progress for ongoing deliveries.</p>
        </div>
      </div>

      {enhancedTrips.length ? (
        <div className="table-card overflow-x-auto" role="region" aria-label="Active trips table" tabIndex="0">
          <table className="table-horizontal">
            <thead>
              <tr>
                <th>Trip ID</th>
                <th>Vehicle</th>
                <th>Driver</th>
                <th>Route</th>
                <th>Progress</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {enhancedTrips.map((trip) => (
                <tr key={trip.id}>
                  <td>{trip.id}</td>
                  <td>{trip.vehicle?.model || trip.vehicleId}</td>
                  <td>{trip.driver?.name || trip.driverId}</td>
                  <td>
                    <div>{trip.source}</div>
                    <div className="text-sm text-slate-500">→ {trip.destination}</div>
                  </td>
                  <td>{trip.progress}%</td>
                  <td><StatusBadge status={trip.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card-panel empty-state">No active trips are currently in progress.</div>
      )}
    </section>
  );
};

export default ActiveTrips;
