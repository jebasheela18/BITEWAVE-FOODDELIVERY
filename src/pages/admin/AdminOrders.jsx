import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import AdminTable from '../../components/admin/AdminTable.jsx';
import AdminModal from '../../components/admin/AdminModal.jsx';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import Badge from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import { useCrud } from '../../hooks/useCrud.js';
import { supabase } from '../../supabaseClient.js';
import { useNotificationStore } from '../../store/useNotificationStore.js';

const STATUS_OPTIONS = ['placed', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'];

const STATUS_VARIANT = {
  delivered: 'mint',
  cancelled: 'tomato',
  placed: 'neutral',
  confirmed: 'default',
  preparing: 'default',
  out_for_delivery: 'default',
};

function StatusEditor({ order, onClose }) {
  const [status, setStatus] = useState(order.status ?? 'placed');
  const [saving, setSaving] = useState(false);
  const addToast = useNotificationStore((s) => s.addToast);

  async function handleSave() {
    setSaving(true);
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', order.id);
    setSaving(false);
    if (error) {
      addToast(`Failed to update: ${error.message}`, 'error');
    } else {
      addToast('Order status updated!', 'success');
      onClose(status);
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-neutral-500">
        Order <span className="font-mono font-bold">{order.id?.slice(0, 8)}…</span>
      </p>
      <div>
        <label className="mb-2 block text-sm font-bold text-neutral-700">New Status</label>
        <select
          className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
          ))}
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => onClose(null)}
          className="flex-1 rounded-full border border-neutral-200 py-2.5 text-sm font-bold text-neutral-600 hover:bg-neutral-50"
        >
          Cancel
        </button>
        <Button onClick={handleSave} disabled={saving} size="sm" className="flex-1">
          {saving ? 'Saving…' : 'Update Status'}
        </Button>
      </div>
    </div>
  );
}

export default function AdminOrders() {
  const { data: orders, loading, remove, refresh } = useCrud(
    'orders',
    '*, restaurants(name)',
    { orderBy: { column: 'created_at', ascending: false } }
  );

  const [editOrder, setEditOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // We manage local updates ourselves since status changes don't go through useCrud.update
  const [localOrders, setLocalOrders] = useState(null);
  const displayed = localOrders ?? orders;

  function handleStatusUpdated(orderId, newStatus) {
    if (newStatus) {
      const base = localOrders ?? orders;
      setLocalOrders(base.map((o) => o.id === orderId ? { ...o, status: newStatus } : o));
    }
    setEditOrder(null);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await remove(deleteTarget.id);
      if (localOrders) setLocalOrders((prev) => prev.filter((o) => o.id !== deleteTarget.id));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black">Orders</h1>
          <p className="mt-1 text-neutral-500">
            {displayed.length} order{displayed.length !== 1 ? 's' : ''} — track and manage
          </p>
        </div>
        <button
          onClick={() => { setLocalOrders(null); refresh(); }}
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
              {
                key: 'id', label: 'Order ID',
                render: (r) => <span className="font-mono text-xs">{r.id?.slice(0, 8)}…</span>,
              },
              { key: 'customer_name', label: 'Customer', render: (r) => r.customer_name ?? '—' },
              { key: 'restaurant', label: 'Restaurant', render: (r) => r.restaurants?.name ?? '—' },
              {
                key: 'total', label: 'Total',
                render: (r) => r.total != null ? `₹${Number(r.total).toFixed(2)}` : '—',
              },
              {
                key: 'status', label: 'Status',
                render: (r) => (
                  <Badge variant={STATUS_VARIANT[r.status] ?? 'neutral'}>
                    {r.status?.replace(/_/g, ' ') ?? 'unknown'}
                  </Badge>
                ),
              },
              {
                key: 'created_at', label: 'Date',
                render: (r) => r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—',
              },
            ]}
            data={displayed}
            onEdit={(row) => setEditOrder(row)}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No orders yet."
          />
        )}
      </div>

      <AdminModal
        open={Boolean(editOrder)}
        onClose={() => setEditOrder(null)}
        title="Update Order Status"
      >
        {editOrder && (
          <StatusEditor
            order={editOrder}
            onClose={(newStatus) => handleStatusUpdated(editOrder.id, newStatus)}
          />
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        message={`Delete order ${deleteTarget?.id?.slice(0, 8)}…? This cannot be undone.`}
        loading={deleting}
      />
    </div>
  );
}
