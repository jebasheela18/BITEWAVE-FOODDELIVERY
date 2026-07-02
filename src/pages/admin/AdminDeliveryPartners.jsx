import { useState } from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import AdminTable from '../../components/admin/AdminTable.jsx';
import AdminModal from '../../components/admin/AdminModal.jsx';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import Badge from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { useCrud } from '../../hooks/useCrud.js';

const EMPTY_FORM = {
  name: '',
  vehicle: '',
  status: 'active',
  rating: '',
  deliveries: '',
  phone: '',
};

function PartnerForm({ value, onChange, onSubmit, onCancel, saving }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="Name"
        value={value.name}
        onChange={(e) => onChange('name', e.target.value)}
        required
        placeholder="Full name"
      />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-sm font-bold text-neutral-700">Vehicle</label>
          <select
            className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
            value={value.vehicle}
            onChange={(e) => onChange('vehicle', e.target.value)}
          >
            <option value="">Select…</option>
            <option value="E-Bike">E-Bike</option>
            <option value="Scooter">Scooter</option>
            <option value="Bicycle">Bicycle</option>
            <option value="Car">Car</option>
            <option value="Motorbike">Motorbike</option>
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm font-bold text-neutral-700">Status</label>
          <select
            className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
            value={value.status}
            onChange={(e) => onChange('status', e.target.value)}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="offline">Offline</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Rating (0–5)"
          type="number"
          step="0.1"
          min="0"
          max="5"
          value={value.rating}
          onChange={(e) => onChange('rating', e.target.value)}
          placeholder="4.8"
        />
        <Input
          label="Total Deliveries"
          type="number"
          min="0"
          value={value.deliveries}
          onChange={(e) => onChange('deliveries', e.target.value)}
          placeholder="0"
        />
      </div>
      <Input
        label="Phone (optional)"
        value={value.phone}
        onChange={(e) => onChange('phone', e.target.value)}
        placeholder="+91 99999 99999"
      />

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-full border border-neutral-200 py-2.5 text-sm font-bold text-neutral-600 hover:bg-neutral-50"
        >
          Cancel
        </button>
        <Button type="submit" disabled={saving} className="flex-1">
          {saving ? 'Saving…' : 'Save Partner'}
        </Button>
      </div>
    </form>
  );
}

export default function AdminDeliveryPartners() {
  const { data: partners, loading, create, update, remove, refresh } = useCrud(
    'delivery_partners',
    '*',
    { orderBy: { column: 'name', ascending: true } }
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  function openAdd() {
    setEditRow(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  }

  function openEdit(row) {
    setEditRow(row);
    setForm({
      name: row.name ?? '',
      vehicle: row.vehicle ?? '',
      status: row.status ?? 'active',
      rating: row.rating ?? '',
      deliveries: row.deliveries ?? '',
      phone: row.phone ?? '',
    });
    setModalOpen(true);
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        vehicle: form.vehicle,
        status: form.status,
        rating: Number(form.rating) || null,
        deliveries: Number(form.deliveries) || 0,
        phone: form.phone || null,
      };
      if (editRow) {
        await update(editRow.id, payload);
      } else {
        await create(payload);
      }
      setModalOpen(false);
    } finally {
      setSaving(false);
    }
  }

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
          <h1 className="text-3xl font-black">Delivery Partners</h1>
          <p className="mt-1 text-neutral-500">
            {partners.length} partner{partners.length !== 1 ? 's' : ''} — manage riders
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={refresh}
            title="Refresh"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-500 transition hover:bg-neutral-50"
          >
            <RefreshCw size={16} />
          </button>
          <Button onClick={openAdd} size="sm">
            <Plus size={16} /> Add Partner
          </Button>
        </div>
      </div>

      <div className="mt-6">
        {loading ? (
          <p className="rounded-xl bg-neutral-50 p-8 text-center text-sm text-neutral-400 animate-pulse">
            Loading…
          </p>
        ) : (
          <AdminTable
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'vehicle', label: 'Vehicle' },
              { key: 'rating', label: 'Rating', render: (r) => r.rating ? `⭐ ${r.rating}` : '—' },
              { key: 'deliveries', label: 'Deliveries', render: (r) => r.deliveries?.toLocaleString() ?? '0' },
              { key: 'phone', label: 'Phone', render: (r) => r.phone ?? '—' },
              {
                key: 'status', label: 'Status',
                render: (r) => (
                  <Badge variant={r.status === 'active' ? 'mint' : 'neutral'}>
                    {r.status}
                  </Badge>
                ),
              },
            ]}
            data={partners}
            onEdit={openEdit}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No delivery partners yet. Click 'Add Partner' to create one."
          />
        )}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editRow ? 'Edit Delivery Partner' : 'Add Delivery Partner'}
      >
        <PartnerForm
          value={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          saving={saving}
        />
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        message={`Remove "${deleteTarget?.name}" from delivery partners?`}
        loading={deleting}
      />
    </div>
  );
}
