import KpiCard from '../components/KpiCard';
import { useStore } from '../context/StoreContext';
import { formatCurrency, formatFuelEfficiency } from '../utils/formatters';

const DashboardView = () => {
  const { totalOperationalCost, averageFuelEfficiency, fleetSummary, completedTrips } = useStore();

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Fleet analytics</p>
          <h1>Operations dashboard</h1>
        </div>
        <button className="primary-button">Sync data</button>
      </div>

      <div className="kpi-grid">
        <KpiCard label="Operational Cost" value={formatCurrency(totalOperationalCost)} note="Updated from completed trips." accent="highlight" />
        <KpiCard label="Average Fuel Efficiency" value={formatFuelEfficiency(averageFuelEfficiency)} note="Lower is better for L/100km." />
        <KpiCard label="Fleet Status" value={`${fleetSummary.Available} Available`} note={`${fleetSummary['On Trip']} On Trip · ${fleetSummary['In Shop']} In Shop`} />
        <KpiCard label="Completed Trips" value={completedTrips.length} note="Tracked since dispatch start." />
      </div>

      <div className="analytics-panel">
        <div className="analytics-card">
          <h2>Latest insights</h2>
          <p>Track cost efficiency and trip closures across your active fleet.</p>
        </div>
      </div>
    </section>
  );
};

export default DashboardView;
