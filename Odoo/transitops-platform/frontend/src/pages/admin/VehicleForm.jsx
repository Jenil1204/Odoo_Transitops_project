import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { formatKilograms } from '../../utils/formatters';

const VehicleForm = () => {
  const navigate = useNavigate();
  const { addVehicle, availableVehicles } = useStore();
  const [form, setForm] = useState({ id: '', model: '', maxCapacity: '', currentOdometer: '' });
  const [error, setError] = useState('');

  const currentCapacity = Number(form.maxCapacity || 0);
  const preview = useMemo(
    () => ({
      id: form.id || 'Van-XX',
      model: form.model || 'Transit Pro',
      maxCapacity: currentCapacity || 0,
    }),
    [form.id, form.model, currentCapacity]
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.id || !form.model || !form.maxCapacity || !form.currentOdometer) {
      setError('Please complete all fields before submitting.');
      return;
    }

    addVehicle({ id: form.id, model: form.model, maxCapacity: Number(form.maxCapacity), initialOdometer: Number(form.currentOdometer) });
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
                value={form.id}
                onChange={(event) => setForm({ ...form, id: event.target.value })}
                placeholder="Van-21"
                required
              />
            </label>
            <label>
              Vehicle name
              <input
                value={form.model}
                onChange={(event) => setForm({ ...form, model: event.target.value })}
                placeholder="Transit Pro"
                required
              />
            </label>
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
