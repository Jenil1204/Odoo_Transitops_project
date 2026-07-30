import { createContext, useContext, useMemo, useState } from 'react';

const StoreContext = createContext(null);
const today = new Date().toISOString();

const initialVehicles = [
  { id: 'MH12AB1234', registrationNumber: 'MH12AB1234', name: 'Van-05', model: 'Transit Pro', type: 'Van', region: 'West', currentOdometer: 12530, maxCapacity: 500, acquisitionCost: 28000, status: 'Available', documents: [] },
  { id: 'KA01CD8890', registrationNumber: 'KA01CD8890', name: 'Truck-12', model: 'CargoMax', type: 'Truck', region: 'South', currentOdometer: 28410, maxCapacity: 1200, acquisitionCost: 76000, status: 'Available', documents: [] },
  { id: 'DL03EF5577', registrationNumber: 'DL03EF5577', name: 'Van-17', model: 'CityRunner', type: 'Van', region: 'North', currentOdometer: 18700, maxCapacity: 420, acquisitionCost: 24000, status: 'In Shop', documents: [] },
  { id: 'GJ05GH2211', registrationNumber: 'GJ05GH2211', name: 'Box-21', model: 'HaulMaster', type: 'Box truck', region: 'West', currentOdometer: 21480, maxCapacity: 950, acquisitionCost: 59000, status: 'Retired', documents: [] },
];

const initialDrivers = [
  { id: 'drv-101', name: 'Alex Morgan', license: 'B-76214', licenseCategory: 'B', expiration: '2027-10-14', contactNumber: '+91 98765 10001', status: 'Available', safetyScore: 91, avatar: 'AM' },
  { id: 'drv-107', name: 'Priya Shah', license: 'C-98327', licenseCategory: 'C', expiration: '2028-03-05', contactNumber: '+91 98765 10002', status: 'Available', safetyScore: 88, avatar: 'PS' },
  { id: 'drv-110', name: 'Marcus Lee', license: 'B-55102', licenseCategory: 'B', expiration: '2026-08-30', contactNumber: '+91 98765 10003', status: 'Off Duty', safetyScore: 85, avatar: 'ML' },
];

const initialTrips = [
  { id: 'trip-001', vehicleId: 'KA01CD8890', driverId: 'drv-101', payloadKg: 820, source: 'Warehouse A', destination: 'Retail Hub', plannedDistance: 325, revenue: 18000, startOdometer: 28410, status: 'Draft', createdAt: today },
];

const initialMaintenanceLogs = [
  { id: 'maint-001', vehicleId: 'DL03EF5577', note: 'Oil change and tire inspection', maintenanceCost: 520, status: 'Open', createdAt: today, closedAt: null },
];

const isExpired = (date) => new Date(date).setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);
const initials = (name) => name.split(' ').filter(Boolean).map((word) => word[0]).join('').slice(0, 2).toUpperCase();

export const StoreProvider = ({ children }) => {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [drivers, setDrivers] = useState(initialDrivers);
  const [trips, setTrips] = useState(initialTrips);
  const [maintenanceLogs, setMaintenanceLogs] = useState(initialMaintenanceLogs);
  const [fuelLogs, setFuelLogs] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [reminders, setReminders] = useState([]);

  const availableVehicles = useMemo(() => vehicles.filter((vehicle) => vehicle.status === 'Available'), [vehicles]);
  const availableDrivers = useMemo(() => drivers.filter((driver) => driver.status === 'Available' && !isExpired(driver.expiration)), [drivers]);
  const activeTrips = useMemo(() => trips.filter((trip) => trip.status === 'Dispatched'), [trips]);
  const pendingTrips = useMemo(() => trips.filter((trip) => trip.status === 'Draft'), [trips]);
  const completedTrips = useMemo(() => trips.filter((trip) => trip.status === 'Completed'), [trips]);
  const licenseAlerts = useMemo(() => drivers.filter((driver) => isExpired(driver.expiration) || new Date(driver.expiration).getTime() - Date.now() < 1000 * 60 * 60 * 24 * 120), [drivers]);

  const fleetSummary = useMemo(() => vehicles.reduce((summary, vehicle) => ({ ...summary, [vehicle.status]: (summary[vehicle.status] || 0) + 1 }), { Available: 0, 'On Trip': 0, 'In Shop': 0, Retired: 0 }), [vehicles]);
  const totalOperationalCost = useMemo(() => fuelLogs.reduce((total, item) => total + item.cost, 0) + expenses.reduce((total, item) => total + item.amount, 0) + maintenanceLogs.reduce((total, item) => total + item.maintenanceCost, 0), [fuelLogs, expenses, maintenanceLogs]);
  const expenseSummary = useMemo(() => ({
    fuelCost: fuelLogs.reduce((total, item) => total + item.cost, 0),
    maintenanceCost: maintenanceLogs.reduce((total, item) => total + item.maintenanceCost, 0) + expenses.filter((item) => item.category === 'Maintenance').reduce((total, item) => total + item.amount, 0),
    tollCost: expenses.filter((item) => item.category === 'Toll').reduce((total, item) => total + item.amount, 0),
    otherCost: expenses.filter((item) => !['Toll', 'Maintenance'].includes(item.category)).reduce((total, item) => total + item.amount, 0),
  }), [fuelLogs, expenses, maintenanceLogs]);
  const averageFuelEfficiency = useMemo(() => {
    const completedWithFuel = completedTrips.filter((trip) => trip.finalOdometer && trip.startOdometer && trip.fuelLiters);
    const distance = completedWithFuel.reduce((total, trip) => total + (trip.finalOdometer - trip.startOdometer), 0);
    const liters = completedWithFuel.reduce((total, trip) => total + trip.fuelLiters, 0);
    return liters ? distance / liters : 0;
  }, [completedTrips]);
  const fleetUtilization = useMemo(() => vehicles.length ? Math.round((vehicles.filter((vehicle) => vehicle.status === 'On Trip').length / vehicles.filter((vehicle) => vehicle.status !== 'Retired').length) * 100) || 0 : 0, [vehicles]);
  const vehicleCostSummary = useMemo(() => vehicles.map((vehicle) => {
    const fuel = fuelLogs.filter((item) => item.vehicleId === vehicle.id).reduce((total, item) => total + item.cost, 0);
    const maintenance = maintenanceLogs.filter((item) => item.vehicleId === vehicle.id).reduce((total, item) => total + item.maintenanceCost, 0) + expenses.filter((item) => item.vehicleId === vehicle.id && item.category === 'Maintenance').reduce((total, item) => total + item.amount, 0);
    const revenue = completedTrips.filter((item) => item.vehicleId === vehicle.id).reduce((total, item) => total + (item.revenue || 0), 0);
    return { vehicleId: vehicle.id, fuel, maintenance, totalOperationalCost: fuel + maintenance, revenue, roi: vehicle.acquisitionCost ? ((revenue - fuel - maintenance) / vehicle.acquisitionCost) * 100 : 0 };
  }), [vehicles, fuelLogs, maintenanceLogs, expenses, completedTrips]);

  const addVehicle = (data) => {
    const registrationNumber = data.registrationNumber?.trim().toUpperCase() || data.id?.trim().toUpperCase();
    if (!registrationNumber) return { error: 'Registration number is required.' };
    if (vehicles.some((vehicle) => vehicle.registrationNumber.toUpperCase() === registrationNumber)) return { error: 'Registration number must be unique.' };
    setVehicles((current) => [...current, { ...data, id: registrationNumber, registrationNumber, name: data.name || registrationNumber, model: data.model.trim(), type: data.type || 'Other', region: data.region || 'Unassigned', maxCapacity: Number(data.maxCapacity), currentOdometer: Number(data.currentOdometer ?? data.initialOdometer), acquisitionCost: Number(data.acquisitionCost || 0), status: data.status || 'Available', documents: data.documents || [] }]);
    return { success: true };
  };
  const updateVehicle = (vehicleId, updates) => setVehicles((current) => current.map((vehicle) => vehicle.id === vehicleId ? { ...vehicle, ...updates } : vehicle));
  const removeVehicle = (vehicleId) => {
    if (trips.some((trip) => trip.vehicleId === vehicleId && trip.status === 'Dispatched')) return { error: 'An active trip is assigned to this vehicle.' };
    setVehicles((current) => current.filter((vehicle) => vehicle.id !== vehicleId));
    return { success: true };
  };
  const addVehicleDocument = (vehicleId, document) => updateVehicle(vehicleId, { documents: [...(vehicles.find((vehicle) => vehicle.id === vehicleId)?.documents || []), document] });

  const addDriver = (data) => {
    if (drivers.some((driver) => driver.license.toUpperCase() === data.license.trim().toUpperCase())) return { error: 'License number must be unique.' };
    setDrivers((current) => [...current, { ...data, id: `drv-${Date.now()}`, license: data.license.trim().toUpperCase(), expiration: data.expiration, contactNumber: data.contactNumber || '', licenseCategory: data.licenseCategory || 'B', safetyScore: Number(data.safetyScore || 80), status: 'Available', avatar: initials(data.name) }]);
    return { success: true };
  };
  const updateDriver = (driverId, updates) => setDrivers((current) => current.map((driver) => driver.id === driverId ? { ...driver, ...updates } : driver));
  const removeDriver = (driverId) => {
    if (trips.some((trip) => trip.driverId === driverId && trip.status === 'Dispatched')) return { error: 'An active trip is assigned to this driver.' };
    setDrivers((current) => current.filter((driver) => driver.id !== driverId));
    return { success: true };
  };

  const createTrip = (data) => {
    const vehicle = vehicles.find((item) => item.id === data.vehicleId);
    const driver = drivers.find((item) => item.id === data.driverId);
    if (!vehicle || vehicle.status !== 'Available') return { error: 'Select an available vehicle.' };
    if (!driver || driver.status !== 'Available' || isExpired(driver.expiration)) return { error: 'Select a driver with an active license.' };
    if (!Number(data.payloadKg) || Number(data.payloadKg) > vehicle.maxCapacity) return { error: 'Cargo weight exceeds the vehicle capacity.' };
    const trip = { id: `trip-${Date.now()}`, ...data, payloadKg: Number(data.payloadKg), plannedDistance: Number(data.plannedDistance), revenue: Number(data.revenue || 0), startOdometer: vehicle.currentOdometer, status: 'Draft', createdAt: new Date().toISOString() };
    setTrips((current) => [...current, trip]);
    return { success: true, trip };
  };
  const dispatchTrip = (tripId) => {
    const trip = trips.find((item) => item.id === tripId);
    const vehicle = vehicles.find((item) => item.id === trip?.vehicleId);
    const driver = drivers.find((item) => item.id === trip?.driverId);
    if (!trip || trip.status !== 'Draft') return { error: 'Only draft trips can be dispatched.' };
    if (!vehicle || vehicle.status !== 'Available' || !driver || driver.status !== 'Available' || isExpired(driver.expiration)) return { error: 'Vehicle or driver is no longer available.' };
    setTrips((current) => current.map((item) => item.id === tripId ? { ...item, status: 'Dispatched', dispatchedAt: new Date().toISOString() } : item));
    updateVehicle(vehicle.id, { status: 'On Trip' });
    updateDriver(driver.id, { status: 'On Trip' });
    return { success: true };
  };
  const completeTrip = ({ tripId, finalOdometer, fuelLiters, fuelCost, tollCost = 0 }) => {
    const trip = trips.find((item) => item.id === tripId);
    if (!trip || trip.status !== 'Dispatched') return { error: 'Only dispatched trips can be completed.' };
    if (Number(finalOdometer) <= trip.startOdometer || Number(fuelLiters) <= 0 || Number(fuelCost) < 0) return { error: 'Enter valid completion values.' };
    setTrips((current) => current.map((item) => item.id === tripId ? { ...item, status: 'Completed', finalOdometer: Number(finalOdometer), fuelLiters: Number(fuelLiters), fuelCost: Number(fuelCost), tollCost: Number(tollCost), completedAt: new Date().toISOString() } : item));
    setFuelLogs((current) => [...current, { id: `fuel-${Date.now()}`, vehicleId: trip.vehicleId, tripId, liters: Number(fuelLiters), cost: Number(fuelCost), date: new Date().toISOString() }]);
    if (Number(tollCost)) setExpenses((current) => [...current, { id: `expense-${Date.now()}`, vehicleId: trip.vehicleId, tripId, category: 'Toll', amount: Number(tollCost), date: new Date().toISOString() }]);
    updateVehicle(trip.vehicleId, { status: 'Available', currentOdometer: Number(finalOdometer) });
    updateDriver(trip.driverId, { status: 'Available' });
    return { success: true };
  };
  const cancelTrip = (tripId) => {
    const trip = trips.find((item) => item.id === tripId);
    if (!trip || !['Draft', 'Dispatched'].includes(trip.status)) return { error: 'This trip cannot be cancelled.' };
    setTrips((current) => current.map((item) => item.id === tripId ? { ...item, status: 'Cancelled', cancelledAt: new Date().toISOString() } : item));
    if (trip.status === 'Dispatched') { updateVehicle(trip.vehicleId, { status: 'Available' }); updateDriver(trip.driverId, { status: 'Available' }); }
    return { success: true };
  };

  const logMaintenance = ({ vehicleId, note, maintenanceCost }) => {
    const vehicle = vehicles.find((item) => item.id === vehicleId);
    if (!vehicle || vehicle.status === 'Retired') return { error: 'Retired vehicles cannot receive active maintenance records.' };
    if (vehicle.status === 'On Trip') return { error: 'Complete or cancel the active trip before starting maintenance.' };
    const log = { id: `maint-${Date.now()}`, vehicleId, note, maintenanceCost: Number(maintenanceCost), status: 'Open', createdAt: new Date().toISOString(), closedAt: null };
    setMaintenanceLogs((current) => [...current, log]); updateVehicle(vehicleId, { status: 'In Shop' }); return { success: true };
  };
  const closeMaintenance = (logId) => {
    const log = maintenanceLogs.find((item) => item.id === logId);
    if (!log || log.status === 'Closed') return { error: 'Maintenance record is already closed.' };
    setMaintenanceLogs((current) => current.map((item) => item.id === logId ? { ...item, status: 'Closed', closedAt: new Date().toISOString() } : item));
    const vehicle = vehicles.find((item) => item.id === log.vehicleId);
    if (vehicle?.status !== 'Retired') updateVehicle(log.vehicleId, { status: 'Available' }); return { success: true };
  };
  const addFuelLog = ({ vehicleId, tripId = null, liters, cost, date = today }) => { if (!vehicleId || Number(liters) <= 0 || Number(cost) < 0) return { error: 'Enter a vehicle, liters, and cost.' }; setFuelLogs((current) => [...current, { id: `fuel-${Date.now()}`, vehicleId, tripId, liters: Number(liters), cost: Number(cost), date }]); return { success: true }; };
  const addExpense = ({ vehicleId, tripId = null, category, amount, date = today, description = '' }) => { if (!category || Number(amount) < 0) return { error: 'Enter an expense category and amount.' }; setExpenses((current) => [...current, { id: `expense-${Date.now()}`, vehicleId, tripId, category, amount: Number(amount), date, description }]); return { success: true }; };
  const sendLicenseReminder = (driver) => { setReminders((current) => [...current, { id: `reminder-${Date.now()}`, driverId: driver.id, message: `License reminder queued for ${driver.name}`, sentAt: new Date().toISOString() }]); return { success: true }; };

  const monthlyTrips = useMemo(() => ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => ({ month, trips: completedTrips.filter((trip) => new Date(trip.completedAt || trip.createdAt).getMonth() === index).length })), [completedTrips]);
  const fuelTrend = useMemo(() => completedTrips.filter((trip) => trip.fuelLiters).map((trip) => ({ month: new Date(trip.completedAt).toLocaleString('default', { month: 'short' }), efficiency: (trip.finalOdometer - trip.startOdometer) / trip.fuelLiters })), [completedTrips]);

  const value = useMemo(() => ({ vehicles, drivers, trips, maintenanceLogs, fuelLogs, expenses, reminders, availableVehicles, availableDrivers, activeTrips, pendingTrips, completedTrips, licenseAlerts, fleetSummary, totalOperationalCost, expenseSummary, averageFuelEfficiency, fleetUtilization, vehicleCostSummary, monthlyTrips, fuelTrend, addVehicle, updateVehicle, removeVehicle, addVehicleDocument, addDriver, updateDriver, removeDriver, createTrip, dispatchTrip, completeTrip, cancelTrip, logMaintenance, closeMaintenance, addFuelLog, addExpense, sendLicenseReminder }), [vehicles, drivers, trips, maintenanceLogs, fuelLogs, expenses, reminders, availableVehicles, availableDrivers, activeTrips, pendingTrips, completedTrips, licenseAlerts, fleetSummary, totalOperationalCost, expenseSummary, averageFuelEfficiency, fleetUtilization, vehicleCostSummary, monthlyTrips, fuelTrend]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used inside a StoreProvider');
  return context;
};
