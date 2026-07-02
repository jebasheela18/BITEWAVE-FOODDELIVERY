import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import AdminTable from '../../components/admin/AdminTable.jsx';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import { useCrud } from '../../hooks/useCrud.js';

export default function AdminCustomers() {
  // Reads from the 'profiles' table. If you use a different table name,
  // replace 'profiles' with your actual table name below.
  const { data: customers, loading, remove, refresh } = useCrud(
    'profiles',
    '*',
    { orderBy: { column: 'created_at', ascending: false } }
  );

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await remove(deleteTarget.id);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Customers</h1>
          <p className="mt-1 text-neutral-500">
            {customers.length} registered customer{customers.length !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={refresh}
          title="Refresh"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition hover:bg-neutral-50"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="rounded-xl bg-neutral-50 p-8 text-center text-sm text-neutral-400 animate-pulse">
            Loading…
          </p>
        ) : (
          <AdminTable
            columns={[
              { key: 'id', label: 'ID', render: (r) => <span className="font-mono text-xs">{String(r.id).slice(0, 8)}…</span> },
              { key: 'name', label: 'Name', render: (r) => r.name ?? r.full_name ?? r.display_name ?? '—' },
              { key: 'email', label: 'Email', render: (r) => r.email ?? '—' },
              { key: 'phone', label: 'Phone', render: (r) => r.phone ?? '—' },
              { key: 'role', label: 'Role', render: (r) => r.role ?? 'customer' },
              {
                key: 'created_at', label: 'Joined',
                render: (r) => r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—',
              },
            ]}
            data={customers}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No customers found."
          />
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        message={`Delete customer "${deleteTarget?.name ?? deleteTarget?.email}"? Their orders and reviews will be orphaned.`}
        loading={deleting}
      />
    </div>
  );
}
