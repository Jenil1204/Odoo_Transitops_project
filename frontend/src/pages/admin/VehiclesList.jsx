import { useMemo, useState } from 'react';
import { Edit3, Eye, Trash2 } from 'lucide-react';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/Modal';
import { useStore } from '../../context/StoreContext';
import { formatKilograms } from '../../utils/formatters';

const itemsPerPage = 5;

const VehiclesList = () => {
  const { vehicles, removeVehicle, updateVehicle } = useStore();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesQuery = vehicle.id.toLowerCase().includes(query.toLowerCase()) || vehicle.model.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === 'All' || vehicle.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [vehicles, query, statusFilter]);

  const pages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const visible = filtered.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleDelete = (vehicle) => {
    setConfirmDelete(vehicle);
  };

  const confirmRemove = () => {
    if (confirmDelete) {
      removeVehicle(confirmDelete.id);
      setConfirmDelete(null);
    }
  };

  const handleStatusCycle = (vehicle) => {
    const nextStatus = vehicle.status === 'Available' ? 'On Trip' : vehicle.status === 'On Trip' ? 'In Shop' : 'Available';
    updateVehicle(vehicle.id, { status: nextStatus });
  };

  return (
    <section className="page-shell">
      <div className="page-header">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-3xl font-semibold text-slate-900">Fleet inventory</h1>
          <p className="mt-2 text-slate-500">Search vehicles, filter status, and manage fleet records.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-[1fr_240px]">
        <div className="card-panel">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <input
                type="text"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm outline-none"
                placeholder="Search vehicle model or ID"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
            <select
              className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option>All</option>
              <option>Available</option>
              <option>On Trip</option>
              <option>In Shop</option>
            </select>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="table-horizontal w-full">
              <thead>
                <tr>
                  <th>Vehicle</th>
                  <th>Capacity</th>
                  <th>Odometer</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((vehicle) => (
                  <tr key={vehicle.id}>
                    <td>
                      <div className="font-medium text-slate-900">{vehicle.id}</div>
                      <div className="text-sm text-slate-500">{vehicle.model}</div>
                    </td>
                    <td>{formatKilograms(vehicle.maxCapacity)}</td>
                    <td>{formatKilograms(vehicle.currentOdometer)}</td>
                    <td><StatusBadge status={vehicle.status} /></td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button type="button" className="action-button" onClick={() => setSelected(vehicle)}>
                          <Eye className="h-4 w-4" />
                        </button>
                        <button type="button" className="action-button" onClick={() => handleStatusCycle(vehicle)}>
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button type="button" className="action-button text-rose-600" onClick={() => handleDelete(vehicle)}>
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
            <span>Showing {visible.length} of {filtered.length} vehicles</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page === 1}
                className="secondary-button disabled:opacity-50"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page === pages}
                className="secondary-button disabled:opacity-50"
                onClick={() => setPage((current) => Math.min(pages, current + 1))}
              >
                Next
              </button>
            </div>
          </div>
        </div>

        <div className="card-panel">
          <h2 className="text-xl font-semibold">Fleet status quick view</h2>
          <div className="mt-5 space-y-4">
            {['Available', 'On Trip', 'In Shop'].map((status) => (
              <div key={status} className="rounded-3xl bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500">{status}</p>
                    <p className="mt-1 text-3xl font-semibold text-slate-900">{vehicles.filter((item) => item.status === status).length}</p>
                  </div>
                  <StatusBadge status={status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selected ? (
        <Modal title={`Vehicle details: ${selected.id}`} onClose={() => setSelected(null)}>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-slate-500">Model</p>
              <p className="text-lg font-semibold text-slate-900">{selected.model}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Capacity</p>
                <p className="mt-2 text-lg font-semibold">{formatKilograms(selected.maxCapacity)}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Odometer</p>
                <p className="mt-2 text-lg font-semibold">{formatKilograms(selected.currentOdometer)}</p>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Status</p>
              <StatusBadge status={selected.status} />
            </div>
          </div>
        </Modal>
      ) : null}

      {confirmDelete ? (
        <Modal title="Confirm deletion" onClose={() => setConfirmDelete(null)}>
          <p className="text-slate-600">Delete {confirmDelete.id}? This action cannot be undone.</p>
          <div className="modal-actions">
            <button className="secondary-button" onClick={() => setConfirmDelete(null)}>Cancel</button>
            <button className="primary-button" onClick={confirmRemove}>Delete vehicle</button>
          </div>
        </Modal>
      ) : null}
    </section>
  );
};

export default VehiclesList;
