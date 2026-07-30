import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import KpiCard from '../../components/KpiCard';
import StatusBadge from '../../components/StatusBadge';
import { useStore } from '../../context/StoreContext';
import { formatCurrency, formatDistance, formatFuelEfficiency } from '../../utils/formatters';

const chartColors = ['#2563eb', '#10b981', '#f97316'];

const AdminDashboard = () => {
  const { fleetSummary, monthlyTrips, maintenanceLogs, drivers, completedTrips, totalOperationalCost, averageFuelEfficiency, availableVehicles, activeTrips } = useStore();

  const licenseAlerts = useMemo(
    () => drivers.filter((driver) => new Date(driver.expiration).getTime() - Date.now() < 1000 * 60 * 60 * 24 * 90),
    [drivers]
  );

  const totalVehicles = availableVehicles.length + fleetSummary['On Trip'] + fleetSummary['In Shop'];

  const recentMaintenances = maintenanceLogs.slice(0, 4);

  const fleetData = [
    { name: 'Available', value: fleetSummary.Available },
    { name: 'On Trip', value: fleetSummary['On Trip'] },
    { name: 'In Shop', value: fleetSummary['In Shop'] },
  ];

  return (
    <section className="page-shell">
      <div className="breadcrumbs text-sm text-slate-500">
        Home / Admin / Dashboard
      </div>

      <div className="page-header">
        <div>
          <p className="eyebrow">Admin panel</p>
          <h1 className="text-3xl font-semibold text-slate-900">Operations dashboard</h1>
          <p className="mt-2 text-slate-500">Track fleet utilization, maintenance trends, and driver alerts in one enterprise view.</p>
        </div>
      </div>

      <div className="kpi-grid">
        <KpiCard label="Total Vehicles" value={totalVehicles} note={`${fleetSummary.Available} available · ${fleetSummary['In Shop']} in shop`} accent="highlight" />
        <KpiCard label="Available Vehicles" value={fleetSummary.Available} note={`${fleetSummary['On Trip']} currently on trip`} />
        <KpiCard label="Drivers" value={drivers.length} note={`${licenseAlerts.length} expiring licenses`} />
        <KpiCard label="Vehicles In Shop" value={fleetSummary['In Shop']} note="Repair workflow in progress" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card-panel">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Fleet utilization</h2>
              <p className="mt-2 text-slate-500">Visualize active operations and available capacity.</p>
            </div>
            <div className="rounded-2xl bg-slate-100 px-4 py-2 text-sm text-slate-700">Current trips: {activeTrips.length}</div>
          </div>
          <div className="mt-8 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={fleetData} dataKey="value" innerRadius={72} outerRadius={110} paddingAngle={4}>
                  {fleetData.map((entry, index) => (
                    <Cell key={entry.name} fill={chartColors[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} vehicles`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold">Trip volume</h2>
          <p className="mt-2 text-slate-500">Month-over-month dispatch movement.</p>
          <div className="mt-7 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrips} margin={{ top: 10, right: 14, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip formatter={(value) => `${value} trips`} />
                <Line type="monotone" dataKey="trips" stroke="#2563eb" strokeWidth={4} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="table-card">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Recent maintenance</h2>
              <p className="mt-2 text-slate-500">Latest shop interventions and repairs.</p>
            </div>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="table-horizontal w-full">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Note</th>
                  <th>Date</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {recentMaintenances.map((log) => (
                  <tr key={log.id}>
                    <td>{log.vehicleId}</td>
                    <td>{log.note}</td>
                    <td>{new Date(log.createdAt).toLocaleDateString()}</td>
                    <td>{formatCurrency(log.maintenanceCost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold">Alerts & summaries</h2>
          <div className="mt-6 space-y-4">
            {licenseAlerts.length ? (
              <div className="rounded-3xl border border-amber-300/40 bg-amber-50 p-5 text-amber-900">
                <p className="font-semibold">License expiry alerts</p>
                <p className="mt-2 text-sm text-amber-700">{licenseAlerts.length} driver(s) need renewal within 90 days.</p>
              </div>
            ) : (
              <div className="rounded-3xl border border-emerald-300/40 bg-emerald-50 p-5 text-emerald-900">
                <p className="font-semibold">No imminent license alerts</p>
                <p className="mt-2 text-sm text-emerald-700">All driver certifications are in good standing.</p>
              </div>
            )}
            <div className="rounded-3xl bg-slate-950/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Fleet efficiency</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{formatFuelEfficiency(averageFuelEfficiency)}</p>
              <p className="mt-1 text-sm text-slate-500">Based on completed trips and current fuel logs.</p>
            </div>
            <div className="rounded-3xl bg-slate-950/5 p-5">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Total operating cost</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{formatCurrency(totalOperationalCost)}</p>
              <p className="mt-1 text-sm text-slate-500">Includes fuel, tolls, and maintenance.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
