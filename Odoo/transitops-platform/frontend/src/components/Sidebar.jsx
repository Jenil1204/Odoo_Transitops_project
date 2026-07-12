import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Truck, Users, CalendarDays, FileText, MapPin, Activity, DollarSign, ShieldCheck, Settings2, ChevronLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = {
  admin: [
    { label: 'Overview', path: '/admin', icon: LayoutDashboard },
    { label: 'Vehicles', path: '/admin/vehicles', icon: Truck },
    { label: 'Drivers', path: '/admin/drivers', icon: Users },
    { label: 'Dispatch', path: '/dispatch', icon: Activity },
    { label: 'Reports', path: '/user/analytics', icon: FileText },
  ],
  user: [
    { label: 'Overview', path: '/user', icon: LayoutDashboard },
    { label: 'Scheduler', path: '/user/scheduler', icon: CalendarDays },
    { label: 'Active Trips', path: '/user/active-trips', icon: MapPin },
    { label: 'Maintenance', path: '/user/maintenance', icon: ShieldCheck },
    { label: 'Expenses', path: '/user/expenses', icon: DollarSign },
  ],
  agent: [
    { label: 'My Trips', path: '/agent', icon: LayoutDashboard },
    { label: 'Complete Trip', path: '/agent/action', icon: Activity },
    { label: 'Fuel Log', path: '/agent/fuel-log', icon: Truck },
    { label: 'Dispatch', path: '/dispatch', icon: MapPin },
  ],
};

const Sidebar = () => {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const items = user ? navItems[user.role] || [] : [];

  return (
    <aside className={`fixed left-0 top-16 z-20 hidden h-[calc(100vh-64px)] overflow-y-auto border-r border-slate-200 bg-white shadow-[12px_0_30px_rgba(15,5,42,0.03)] transition-all duration-300 lg:block dark:border-slate-700 dark:bg-slate-900 ${collapsed ? 'w-20' : 'w-64'}`}>
      <div className="flex items-center justify-between gap-3 px-4 py-6 border-b border-slate-200 dark:border-slate-700">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest font-semibold text-slate-500 dark:text-slate-400 truncate">TransitOps</p>
          {!collapsed && <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white truncate">Fleet Console</h2>}
        </div>
        <button 
          type="button" 
          onClick={() => setCollapsed((value) => !value)} 
          className="flex-shrink-0 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition"
          aria-label="Toggle sidebar"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <nav className="space-y-1 p-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' 
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`
              }
              title={collapsed ? item.label : undefined}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="mx-4 mb-6 mt-8 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 border border-blue-200 dark:border-blue-800/50 p-5">
          <p className="font-semibold text-slate-900 dark:text-white text-sm">Fleet Dashboard</p>
          <div className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <p>📊 <span className="font-medium">Role:</span> {user?.role}</p>
            <p>🚀 Manage fleet efficiency and operations</p>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
