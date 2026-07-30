import { useMemo } from 'react';
import KpiCard from '../../components/KpiCard';
import { useStore } from '../../context/StoreContext';
import { Truck, Users, Route as RouteIcon } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from 'recharts';

const Dashboard = () => {
  const { availableVehicles, availableDrivers, activeTrips, monthlyTrips, fuelTrend } = useStore();

  const totalTrips = useMemo(
    () => monthlyTrips.reduce((sum, item) => sum + item.trips, 0),
    [monthlyTrips]
  );

  const latestEfficiency = fuelTrend[fuelTrend.length - 1]?.efficiency || 0;

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">User dashboard</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Fleet performance</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Access upcoming deliveries, load capacity, and fuel efficiency across the network.</p>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <KpiCard 
          label="Available vehicles" 
          value={availableVehicles.length}
          icon={Truck}
          accent="highlight"
          trend={{ positive: true, value: 12 }}
        />
        <KpiCard 
          label="Available drivers" 
          value={availableDrivers.length}
          icon={Users}
          accent="success"
          trend={{ positive: true, value: 8 }}
        />
        <KpiCard 
          label="Active trips" 
          value={activeTrips.length}
          icon={RouteIcon}
          accent="warning"
          trend={{ positive: false, value: 5 }}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2 mt-6">
        <div className="card-panel h-96">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Monthly trips</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Volume trend for the last six months.</p>
            </div>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">Total {totalTrips}</p>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={monthlyTrips} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tripGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0.08} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="trips" stroke="#0EA5E9" fill="url(#tripGradient)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card-panel h-96">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Fuel efficiency</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Efficiency improvement from the last quarter.</p>
            </div>
            <p className="text-sm font-semibold text-green-600 dark:text-green-400">Latest {latestEfficiency.toFixed(1)} km/L</p>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <RadialBarChart
              data={[{ name: 'Efficiency', value: latestEfficiency, fill: '#22C55E' }]}
              innerRadius="10%"
              outerRadius="80%"
              barSize={16}
            >
              <PolarAngleAxis type="number" domain={[0, 15]} tick={false} />
              <RadialBar minAngle={15} background clockWise dataKey="value" cornerRadius={8} />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3 mt-6">
        <div className="card-panel">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wide">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Fuel Consumption</span>
                <span className="font-semibold text-slate-900 dark:text-white">245L</span>
              </div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 w-2/3"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600 dark:text-slate-400">Maintenance Due</span>
                <span className="font-semibold text-slate-900 dark:text-white">3 vehicles</span>
              </div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 w-1/3"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card-panel">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wide mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Trip completed</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">10 minutes ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3 pb-3 border-b border-slate-200 dark:border-slate-700">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">New driver added</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">1 hour ago</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Maintenance alert</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">2 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card-panel">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wide mb-4">Performance Score</h3>
          <div className="flex flex-col items-center justify-center py-6">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 opacity-20"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-slate-900 dark:text-white">8.7</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">out of 10</div>
              </div>
            </div>
            <div className="mt-4 text-center text-sm text-slate-600 dark:text-slate-400">
              <p>Excellent fleet operations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
