import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const DriverForm = () => {
  const navigate = useNavigate();
  const { addDriver } = useStore();
  const [form, setForm] = useState({ name: '', license: '', licenseCategory: 'B', expiration: '', contactNumber: '', safetyScore: '80' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.license || !form.expiration) {
      setError('Please complete all fields.');
      return;
    }

    if (new Date(form.expiration) < new Date().setHours(0, 0, 0, 0)) { setError('An expired license cannot be registered as available.'); return; }
    const result = addDriver(form);
    if (result.error) { setError(result.error); return; }
    navigate('/admin/drivers');
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-3xl font-semibold text-slate-900">Register new driver</h1>
          <p className="mt-2 text-slate-500">Add a licensed driver and track expiration alerts automatically.</p>
        </div>
      </div>

      <div className="card-panel max-w-2xl">
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Driver name
            <input
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="Alex Morgan"
              required
            />
          </label>
          <label>
            License number
            <input
              value={form.license}
              onChange={(event) => setForm({ ...form, license: event.target.value })}
              placeholder="B-76214"
              required
            />
          </label>
          <label>
            Expiration date
            <input
              type="date"
              value={form.expiration}
              onChange={(event) => setForm({ ...form, expiration: event.target.value })}
              required
            />
          </label>
          <label>License category<select value={form.licenseCategory} onChange={(event) => setForm({ ...form, licenseCategory: event.target.value })}><option>B</option><option>C</option><option>Heavy</option></select></label>
          <label>Contact number<input type="tel" value={form.contactNumber} onChange={(event) => setForm({ ...form, contactNumber: event.target.value })} placeholder="+91 98765 10004" required /></label>
          <label>Safety score<input type="number" min="0" max="100" value={form.safetyScore} onChange={(event) => setForm({ ...form, safetyScore: event.target.value })} required /></label>
          {error ? <div className="form-error">{error}</div> : null}
          <button className="primary-button" type="submit">Register driver</button>
        </form>
      </div>
    </section>
  );
};

export default DriverForm;
