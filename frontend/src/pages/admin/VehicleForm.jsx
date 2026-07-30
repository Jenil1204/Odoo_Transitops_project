import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatKilograms } from '../../utils/formatters';

const VehicleForm = () => {
  const navigate = useNavigate();
  const { addVehicle, availableVehicles } = useStore();
  const [form, setForm] = useState({ registrationNumber: '', name: '', model: '', type: 'Van', region: 'West', maxCapacity: '', currentOdometer: '', acquisitionCost: '' });
  const [error, setError] = useState('');

  const currentCapacity = Number(form.maxCapacity || 0);
  const preview = useMemo(
    () => ({
      id: form.registrationNumber || 'REG-0000',
      model: form.model || 'Transit Pro',
      maxCapacity: currentCapacity || 0,
    }),
    [form.registrationNumber, form.model, currentCapacity]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.registrationNumber || !form.name || !form.model || !form.maxCapacity || !form.currentOdometer || !form.acquisitionCost) {
      setError('Please complete all fields before submitting.');
      return;
    }

    const result = addVehicle(form);
    if (result.error) { setError(result.error); return; }
    navigate('/admin/vehicles');
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-3xl font-semibold text-slate-900">Register new vehicle</h1>
          <p className="mt-2 text-slate-500">Add a fleet asset, review capacity, and validate dispatch readiness.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="card-panel">
          <form className="form-grid" onSubmit={handleSubmit}>
            <label>
              Registration number
              <input
                value={form.registrationNumber}
                onChange={(event) => setForm({ ...form, registrationNumber: event.target.value })}
                placeholder="MH12AB1234"
                required
              />
            </label>
            <label>
              Vehicle name
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Van-21"
                required
              />
            </label>
            <label>Model<input value={form.model} onChange={(event) => setForm({ ...form, model: event.target.value })} placeholder="Transit Pro" required /></label>
            <label>Vehicle type<select value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })}><option>Van</option><option>Truck</option><option>Box truck</option><option>Other</option></select></label>
            <label>Region<select value={form.region} onChange={(event) => setForm({ ...form, region: event.target.value })}><option>West</option><option>North</option><option>South</option><option>East</option></select></label>
            <label>
              Max capacity (kg)
              <input
                type="number"
                value={form.maxCapacity}
                onChange={(event) => setForm({ ...form, maxCapacity: event.target.value })}
                placeholder="500"
                required
              />
            </label>
            <label>Acquisition cost<input type="number" min="0" value={form.acquisitionCost} onChange={(event) => setForm({ ...form, acquisitionCost: event.target.value })} placeholder="28000" required /></label>
            <label>
              Current odometer
              <input
                type="number"
                value={form.currentOdometer}
                onChange={(event) => setForm({ ...form, currentOdometer: event.target.value })}
                placeholder="15000"
                required
              />
            </label>
            {error ? <div className="form-error">{error}</div> : null}
            <button className="primary-button" type="submit">
              Register vehicle
            </button>
          </form>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold">Live capacity preview</h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Vehicle</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">{preview.id}</p>
              <p className="text-slate-500">{preview.model}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Capacity</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{formatKilograms(preview.maxCapacity)}</p>
            </div>
            <div className="rounded-3xl bg-emerald-50 p-5">
              <p className="text-sm text-slate-500">Fleet readiness</p>
              <p className="mt-2 text-xl font-semibold text-emerald-800">{availableVehicles.length} vehicles ready for dispatch</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleForm;
