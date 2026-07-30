import { useMemo, useState } from 'react';
import { MoreHorizontal, Trash2 } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import { useStore } from '../../context/StoreContext';

const DriversList = () => {
  const { drivers, removeDriver } = useStore();
  const [selected, setSelected] = useState(null);
  const [deleteDriver, setDeleteDriver] = useState(null);

  const licenseAlerts = useMemo(
    () => drivers.filter((driver) => new Date(driver.expiration).getTime() - Date.now() < 1000 * 60 * 60 * 24 * 120),
    [drivers]
  );

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-3xl font-semibold text-slate-900">Driver roster</h1>
          <p className="mt-2 text-slate-500">Manage licenses, safety ratings, and active status for your team.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <div className="card-panel">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Drivers</h2>
              <p className="mt-1 text-slate-500">Tap to review details or manage assignments.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-700">{licenseAlerts.length} expiring soon</div>
          </div>

          <div className="mt-6 space-y-4">
            {drivers.map((driver) => (
              <div key={driver.id} className="status-card rounded-3xl bg-slate-50 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-900 text-white">{driver.avatar}</div>
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{driver.name}</p>
                    <p className="text-sm text-slate-500">License {driver.license}</p>
                    <p className="mt-1 text-sm text-slate-500">Expiry {new Date(driver.expiration).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3 sm:items-start sm:flex-row sm:justify-between">
                  <div className="w-full max-w-[220px] rounded-3xl bg-white p-4 text-sm shadow-sm">
                    <p className="text-slate-500">Safety score</p>
                    <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
                      <div className="h-full rounded-full bg-emerald-500" style={{ width: `${driver.safetyScore}%` }} />
                    </div>
                    <p className="mt-2 text-sm text-slate-500">{driver.safetyScore}%</p>
                  </div>
                  <StatusBadge status={driver.status} />
                  <button type="button" className="action-button" onClick={() => setSelected(driver)}>
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                  <button type="button" className="action-button text-rose-600" onClick={() => setDeleteDriver(driver)}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold">Driver performance</h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Available drivers</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{drivers.filter((driver) => driver.status === 'Available').length}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">On trip</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{drivers.filter((driver) => driver.status === 'On Trip').length}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Licenses expiring soon</p>
              <p className="mt-2 text-3xl font-semibold text-slate-900">{licenseAlerts.length}</p>
            </div>
          </div>
        </div>
      </div>

      {selected ? (
        <Modal title={`Driver details: ${selected.name}`} onClose={() => setSelected(null)}>
          <div className="space-y-4">
            <p className="text-sm text-slate-500">License</p>
            <p className="text-lg font-semibold text-slate-900">{selected.license}</p>
            <p className="text-sm text-slate-500">Expiry date</p>
            <p className="text-lg text-slate-900">{new Date(selected.expiration).toLocaleDateString()}</p>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Safety score</p>
              <p className="mt-2 text-2xl font-semibold text-emerald-700">{selected.safetyScore}%</p>
            </div>
          </div>
        </Modal>
      ) : null}

      {deleteDriver ? (
        <Modal title="Remove driver" onClose={() => setDeleteDriver(null)}>
          <p className="text-slate-600">Remove {deleteDriver.name} from the fleet roster?</p>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setDeleteDriver(null)}>Cancel</button>
            <button className="primary-button" onClick={() => { removeDriver(deleteDriver.id); setDeleteDriver(null); }}>Remove</button>
          </div>
        </Modal>
      ) : null}
    </section>
  );
};

export default DriversList;
