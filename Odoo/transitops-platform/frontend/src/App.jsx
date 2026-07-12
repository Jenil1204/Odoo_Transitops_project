import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import AdminDashboard from './pages/admin/Dashboard';
import VehiclesList from './pages/admin/VehiclesList';
import VehicleForm from './pages/admin/VehicleForm';
import DriversList from './pages/admin/DriversList';
import DriverForm from './pages/admin/DriverForm';
import UserDashboard from './pages/user/Dashboard';
import TripScheduler from './pages/user/TripScheduler';
import AnalyticsReports from './pages/user/AnalyticsReports';
import MaintenanceLog from './pages/user/MaintenanceLog';
import ExpenseTracker from './pages/user/ExpenseTracker';
import ActiveTrips from './pages/user/ActiveTrips';
import MyTrips from './pages/agent/MyTrips';
import TripAction from './pages/agent/TripAction';
import FuelLogForm from './pages/agent/FuelLogForm';
import DispatchView from './pages/DispatchView';
import ActiveTripsView from './pages/ActiveTripsView';

const DashboardRedirect = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role === 'admin') return <Navigate to="/admin" replace />;
  if (user.role === 'user') return <Navigate to="/user" replace />;
  if (user.role === 'agent') return <Navigate to="/agent" replace />;

  return <Navigate to="/login" replace />;
};

const App = () => {
  const { user } = useAuth();
  const location = useLocation();
  const isAuthScreen = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {!isAuthScreen && user ? <Navbar /> : null}
      <div className={user && !isAuthScreen ? 'lg:pl-64' : ''}>
        {!isAuthScreen && user ? <Sidebar /> : null}
        <main className={user && !isAuthScreen ? '' : ''}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute roles={['admin', 'user', 'agent']}><DashboardRedirect /></ProtectedRoute>} />

            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/admin/vehicles" element={<ProtectedRoute roles={['admin']}><VehiclesList /></ProtectedRoute>} />
            <Route path="/admin/vehicles/new" element={<ProtectedRoute roles={['admin']}><VehicleForm /></ProtectedRoute>} />
            <Route path="/admin/drivers" element={<ProtectedRoute roles={['admin']}><DriversList /></ProtectedRoute>} />
            <Route path="/admin/drivers/new" element={<ProtectedRoute roles={['admin']}><DriverForm /></ProtectedRoute>} />

            <Route path="/user" element={<ProtectedRoute roles={['user']}><UserDashboard /></ProtectedRoute>} />
            <Route path="/user/scheduler" element={<ProtectedRoute roles={['user']}><TripScheduler /></ProtectedRoute>} />
            <Route path="/user/maintenance" element={<ProtectedRoute roles={['user']}><MaintenanceLog /></ProtectedRoute>} />
            <Route path="/user/expenses" element={<ProtectedRoute roles={['user']}><ExpenseTracker /></ProtectedRoute>} />
            <Route path="/user/analytics" element={<ProtectedRoute roles={['user']}><AnalyticsReports /></ProtectedRoute>} />
            <Route path="/user/active-trips" element={<ProtectedRoute roles={['user']}><ActiveTrips /></ProtectedRoute>} />

            <Route path="/agent" element={<ProtectedRoute roles={['agent']}><MyTrips /></ProtectedRoute>} />
            <Route path="/agent/action" element={<ProtectedRoute roles={['agent']}><TripAction /></ProtectedRoute>} />
            <Route path="/agent/fuel-log" element={<ProtectedRoute roles={['agent']}><FuelLogForm /></ProtectedRoute>} />

            <Route path="/dispatch" element={<ProtectedRoute roles={['admin', 'agent']}><DispatchView /></ProtectedRoute>} />
            <Route path="/active-trips" element={<ProtectedRoute roles={['admin', 'agent', 'user']}><ActiveTripsView /></ProtectedRoute>} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
