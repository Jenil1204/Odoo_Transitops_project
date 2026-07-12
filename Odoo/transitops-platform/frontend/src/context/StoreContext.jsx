import { createContext, useContext, useMemo, useState } from 'react';

const StoreContext = createContext(null);

const initialVehicles = [
  { id: 'Van-05', model: 'Transit Pro', currentOdometer: 12530, maxCapacity: 500, status: 'Available' },
  { id: 'Truck-12', model: 'CargoMax', currentOdometer: 28410, maxCapacity: 1200, status: 'Available' },
  { id: 'Van-17', model: 'CityRunner', currentOdometer: 18700, maxCapacity: 420, status: 'In Shop' },
  { id: 'Box-21', model: 'HaulMaster', currentOdometer: 21480, maxCapacity: 950, status: 'Available' },
];

const initialDrivers = [
  { id: 'drv-101', name: 'Alex Morgan', license: 'B-76214', expiration: '2027-10-14', status: 'Available', safetyScore: 91, avatar: 'AM' },
  { id: 'drv-107', name: 'Priya Shah', license: 'C-98327', expiration: '2028-03-05', status: 'Available', safetyScore: 88, avatar: 'PS' },
  { id: 'drv-110', name: 'Marcus Lee', license: 'B-55102', expiration: '2026-08-30', status: 'On Trip', safetyScore: 85, avatar: 'ML' },
];

const initialTrips = [
  {
    id: 'trip-001',
    vehicleId: 'Truck-12',
    driverId: 'drv-110',
    payloadKg: 820,
    source: 'Warehouse A',
    destination: 'Retail Hub',
    startOdometer: 28410,
    status: 'On Trip',
    eta: '2h 30m',
    progress: 68,
    createdAt: new Date().toISOString(),
  },
];

const initialCompletedTrips = [
  {
    id: 'trip-000',
    vehicleId: 'Van-05',
    driverId: 'drv-101',
    payloadKg: 450,
    source: 'Depot 3',
    destination: 'North Terminal',
    startOdometer: 12530,
    finalOdometer: 12820,
    fuelConsumed: 28,
    fuelCost: 4200,
    tollCost: 320,
    tripDistance: 290,
    maintenanceCost: 0,
    completedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const initialMaintenanceLogs = [
  {
    id: 'maint-001',
    vehicleId: 'Van-17',
    note: 'Oil change + tire inspection',
    maintenanceCost: 520,
    createdAt: new Date(Date.now() - 43200000).toISOString(),
  },
];

export const StoreProvider = ({ children }) => {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [drivers, setDrivers] = useState(initialDrivers);
  const [trips, setTrips] = useState(initialTrips);
  const [completedTrips, setCompletedTrips] = useState(initialCompletedTrips);
  const [maintenanceLogs, setMaintenanceLogs] = useState(initialMaintenanceLogs);

  const availableVehicles = useMemo(
    () => vehicles.filter((vehicle) => vehicle.status === 'Available'),
    [vehicles]
  );

  const availableDrivers = useMemo(
    () => drivers.filter((driver) => driver.status === 'Available'),
    [drivers]
  );

  const activeTrips = useMemo(
    () => trips.filter((trip) => trip.status === 'On Trip'),
    [trips]
  );

  const fleetSummary = useMemo(
    () =>
      vehicles.reduce(
        (summary, vehicle) => {
          summary[vehicle.status] = (summary[vehicle.status] || 0) + 1;
          return summary;
        },
        { Available: 0, 'On Trip': 0, 'In Shop': 0 }
      ),
    [vehicles]
  );

  const totalOperationalCost = useMemo(
    () =>
      completedTrips.reduce((value, trip) => value + trip.fuelCost + (trip.maintenanceCost || 0) + (trip.tollCost || 0), 0),
    [completedTrips]
  );

  const averageFuelEfficiency = useMemo(() => {
    if (!completedTrips.length) return 0;
    const totalDistance = completedTrips.reduce((value, trip) => value + (trip.finalOdometer - trip.startOdometer), 0);
    const totalFuel = completedTrips.reduce((value, trip) => value + trip.fuelConsumed, 0);
    if (!totalFuel) return 0;
    return totalDistance / totalFuel;
  }, [completedTrips]);

  const monthlyTrips = useMemo(
    () => [
      { month: 'Jan', trips: 22 },
      { month: 'Feb', trips: 18 },
      { month: 'Mar', trips: 24 },
      { month: 'Apr', trips: 20 },
      { month: 'May', trips: 26 },
      { month: 'Jun', trips: 28 },
    ],
    []
  );

  const fuelTrend = useMemo(
    () => [
      { month: 'Jan', efficiency: 11.4 },
      { month: 'Feb', efficiency: 11.7 },
      { month: 'Mar', efficiency: 12.0 },
      { month: 'Apr', efficiency: 12.4 },
      { month: 'May', efficiency: 12.7 },
      { month: 'Jun', efficiency: 12.8 },
    ],
    []
  );

  const expenseSummary = useMemo(() => {
    const fuelCost = completedTrips.reduce((total, trip) => total + trip.fuelCost, 0);
    const maintenanceCost = completedTrips.reduce((total, trip) => total + (trip.maintenanceCost || 0), 0);
    const tollCost = completedTrips.reduce((total, trip) => total + (trip.tollCost || 0), 0);
    return { fuelCost, maintenanceCost, tollCost };
  }, [completedTrips]);

  const addVehicle = ({ id, model, maxCapacity, initialOdometer }) => {
    setVehicles((current) => [
      ...current,
      {
        id,
        model,
        maxCapacity,
        currentOdometer: initialOdometer,
        status: 'Available',
      },
    ]);
  };

  const addDriver = ({ name, license, expiration, safetyScore = 84 }) => {
    setDrivers((current) => [
      ...current,
      {
        id: `drv-${Date.now()}`,
        name,
        license,
        expiration,
        status: 'Available',
        safetyScore,
        avatar: name
          .split(' ')
          .map((segment) => segment[0])
          .join(''),
      },
    ]);
  };

  const removeVehicle = (vehicleId) => {
    setVehicles((current) => current.filter((vehicle) => vehicle.id !== vehicleId));
  };

  const removeDriver = (driverId) => {
    setDrivers((current) => current.filter((driver) => driver.id !== driverId));
  };

  const updateVehicle = (vehicleId, updates) => {
    setVehicles((current) =>
      current.map((vehicle) => (vehicle.id === vehicleId ? { ...vehicle, ...updates } : vehicle))
    );
  };

  const logMaintenance = ({ vehicleId, note, maintenanceCost = 0 }) => {
    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle.id === vehicleId ? { ...vehicle, status: 'In Shop' } : vehicle
      )
    );
    setMaintenanceLogs((current) => [
      ...current,
      {
        id: `maint-${Date.now()}`,
        vehicleId,
        note,
        maintenanceCost,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const createTrip = ({ vehicleId, driverId, payloadKg, source = 'Warehouse A', destination = 'Retail Hub' }) => {
    const vehicle = vehicles.find((item) => item.id === vehicleId);
    const driver = drivers.find((item) => item.id === driverId);
    if (!vehicle || !driver) return;

    setVehicles((current) =>
      current.map((item) =>
        item.id === vehicleId ? { ...item, status: 'On Trip' } : item
      )
    );
    setDrivers((current) =>
      current.map((item) =>
        item.id === driverId ? { ...item, status: 'On Trip' } : item
      )
    );

    setTrips((current) => [
      ...current,
      {
        id: `trip-${Date.now()}`,
        vehicleId,
        driverId,
        payloadKg,
        source,
        destination,
        startOdometer: vehicle.currentOdometer,
        status: 'On Trip',
        eta: '2h 50m',
        progress: 12,
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const completeTrip = ({ tripId, finalOdometer, fuelConsumed, fuelCost, tollCost = 0 }) => {
    const trip = trips.find((item) => item.id === tripId);
    if (!trip) return;

    setTrips((current) => current.filter((item) => item.id !== tripId));
    setCompletedTrips((current) => [
      ...current,
      {
        ...trip,
        finalOdometer,
        fuelConsumed,
        fuelCost,
        tollCost,
        tripDistance: finalOdometer - trip.startOdometer,
        maintenanceCost: 0,
        completedAt: new Date().toISOString(),
      },
    ]);

    setVehicles((current) =>
      current.map((vehicle) =>
        vehicle.id === trip.vehicleId
          ? { ...vehicle, status: 'Available', currentOdometer: finalOdometer }
          : vehicle
      )
    );

    setDrivers((current) =>
      current.map((driver) =>
        driver.id === trip.driverId ? { ...driver, status: 'Available' } : driver
      )
    );
  };

  const value = useMemo(
    () => ({
      vehicles,
      drivers,
      trips,
      completedTrips,
      maintenanceLogs,
      availableVehicles,
      availableDrivers,
      activeTrips,
      fleetSummary,
      totalOperationalCost,
      averageFuelEfficiency,
      monthlyTrips,
      fuelTrend,
      expenseSummary,
      addVehicle,
      addDriver,
      removeVehicle,
      removeDriver,
      updateVehicle,
      logMaintenance,
      createTrip,
      completeTrip,
    }),
    [
      vehicles,
      drivers,
      trips,
      completedTrips,
      maintenanceLogs,
      availableVehicles,
      availableDrivers,
      activeTrips,
      fleetSummary,
      totalOperationalCost,
      averageFuelEfficiency,
      monthlyTrips,
      fuelTrend,
      expenseSummary,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return context;
};
