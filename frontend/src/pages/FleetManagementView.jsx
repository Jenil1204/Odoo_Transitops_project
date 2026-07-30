import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

const FleetManagementView = () => {
  const { vehicles, drivers, addVehicle, addDriver, logMaintenance } = useStore();
  const [vehicleForm, setVehicleForm] = useState({ id: '', model: '', maxCapacity: '', initialOdometer: '' });
  const [driverForm, setDriverForm] = useState({ name: '', license: '', expiration: '' });
  const [maintenanceVehicle, setMaintenanceVehicle] = useState(null);
  const [maintenanceNote, setMaintenanceNote] = useState('');

  const submitVehicle = (event) => {
    event.preventDefault();
    addVehicle({
      id: vehicleForm.id,
      model: vehicleForm.model,
      maxCapacity: Number(vehicleForm.maxCapacity),
      initialOdometer: Number(vehicleForm.initialOdometer),
    });
    setVehicleForm({ id: '', model: '', maxCapacity: '', initialOdometer: '' });
  };

  const submitDriver = (event) => {
    event.preventDefault();
    addDriver(driverForm);
    setDriverForm({ name: '', license: '', expiration: '' });
  };

  const openMaintenance = (vehicle) => {
    setMaintenanceVehicle(vehicle);
    setMaintenanceNote('');
  };

  const handleMaintenance = () => {
    if (!maintenanceVehicle) return;
    logMaintenance({ vehicleId: maintenanceVehicle.id, note: maintenanceNote });
    setMaintenanceVehicle(null);
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Fleet operations</p>
          <h1>Vehicle & driver management</h1>
        </div>
      </div>

      <div className="grid-two-column">
        <div className="card-panel">
          <h2>Register vehicle</h2>
          <form className="form-grid" onSubmit={submitVehicle}>
            <label>
              Vehicle ID
              <input value={vehicleForm.id} onChange={(e) => setVehicleForm({ ...vehicleForm, id: e.target.value })} required placeholder="Van-05" />
            </label>
            <label>
              Model
              <input value={vehicleForm.model} onChange={(e) => setVehicleForm({ ...vehicleForm, model: e.target.value })} required placeholder="Transit Pro" />
            </label>
            <label>
              Max Capacity (kg)
              <input type="number" value={vehicleForm.maxCapacity} onChange={(e) => setVehicleForm({ ...vehicleForm, maxCapacity: e.target.value })} required placeholder="500" />
            </label>
            <label>
              Initial Odometer
              <input type="number" value={vehicleForm.initialOdometer} onChange={(e) => setVehicleForm({ ...vehicleForm, initialOdometer: e.target.value })} required placeholder="12530" />
            </label>
            <button className="primary-button" type="submit">Add vehicle</button>
          </form>
        </div>

        <div className="card-panel">
          <h2>Register driver</h2>
          <form className="form-grid" onSubmit={submitDriver}>
            <label>
              Driver name
              <input value={driverForm.name} onChange={(e) => setDriverForm({ ...driverForm, name: e.target.value })} required placeholder="Alex Morgan" />
            </label>
            <label>
              License number
              <input value={driverForm.license} onChange={(e) => setDriverForm({ ...driverForm, license: e.target.value })} required placeholder="B-76214" />
            </label>
            <label>
              Expiration date
              <input type="date" value={driverForm.expiration} onChange={(e) => setDriverForm({ ...driverForm, expiration: e.target.value })} required />
            </label>
            <button className="primary-button" type="submit">Add driver</button>
          </form>
        </div>
      </div>

      <div className="table-card">
        <h2>Fleet status</h2>
        <div className="status-grid">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="status-card">
              <div>
                <h3>{vehicle.id}</h3>
                <p>{vehicle.model}</p>
              </div>
              <div>
                <StatusBadge status={vehicle.status} />
                <button className="secondary-button" onClick={() => openMaintenance(vehicle)}>
                  Log maintenance
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="table-card">
        <h2>Driver roster</h2>
        <div className="status-grid">
          {drivers.map((driver) => (
            <div key={driver.id} className="status-card">
              <div>
                <h3>{driver.name}</h3>
                <p>{driver.license}</p>
              </div>
              <StatusBadge status={driver.status} />
            </div>
          ))}
        </div>
      </div>

      {maintenanceVehicle ? (
        <Modal title={`Maintenance for ${maintenanceVehicle.id}`} onClose={() => setMaintenanceVehicle(null)}>
          <label>
            Note
            <textarea value={maintenanceNote} onChange={(e) => setMaintenanceNote(e.target.value)} placeholder="Oil change, tire service…" />
          </label>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setMaintenanceVehicle(null)}>
              Cancel
            </button>
            <button className="primary-button" onClick={handleMaintenance}>
              Save maintenance
            </button>
          </div>
        </Modal>
      ) : null}
    </section>
  );
};

export default FleetManagementView;
