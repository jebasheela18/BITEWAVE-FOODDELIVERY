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
  code: '',
  description: '',
  discount: '',
  discount_type: 'percentage', // 'percentage' | 'flat' | 'free_delivery'
  expires: '',
  status: 'active',
  min_order: '',
};

function OfferForm({ value, onChange, onSubmit, onCancel, saving }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Coupon Code"
          value={value.code}
          onChange={(e) => onChange('code', e.target.value.toUpperCase())}
          required
          placeholder="e.g. SAVE20"
        />
        <div>
          <label className="mb-2 block text-sm font-bold text-neutral-700">Status</label>
          <select
            className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
            value={value.status}
            onChange={(e) => onChange('status', e.target.value)}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="expired">Expired</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-neutral-700">Description</label>
        <textarea
          className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20 resize-none"
          rows={2}
          value={value.description}
          onChange={(e) => onChange('description', e.target.value)}
          placeholder="Brief offer description…"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-2 block text-sm font-bold text-neutral-700">Discount Type</label>
          <select
            className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
            value={value.discount_type}
            onChange={(e) => onChange('discount_type', e.target.value)}
          >
            <option value="percentage">Percentage (%)</option>
            <option value="flat">Flat (₹)</option>
            <option value="free_delivery">Free Delivery</option>
          </select>
        </div>
        <Input
          label={value.discount_type === 'percentage' ? 'Discount %' : value.discount_type === 'flat' ? 'Discount ₹' : 'Value'}
          type="number"
          min="0"
          value={value.discount}
          onChange={(e) => onChange('discount', e.target.value)}
          placeholder={value.discount_type === 'percentage' ? '20' : '50'}
          disabled={value.discount_type === 'free_delivery'}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Expires On"
          type="date"
          value={value.expires}
          onChange={(e) => onChange('expires', e.target.value)}
        />
        <Input
          label="Min Order Amount (₹)"
          type="number"
          min="0"
          value={value.min_order}
          onChange={(e) => onChange('min_order', e.target.value)}
          placeholder="0"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 rounded-full border border-neutral-200 py-2.5 text-sm font-bold text-neutral-600 hover:bg-neutral-50"
        >
          Cancel
        </button>
        <Button type="submit" disabled={saving} className="flex-1">
          {saving ? 'Saving…' : 'Save Offer'}
        </Button>
      </div>
    </form>
  );
}

function formatDiscount(row) {
  if (row.discount_type === 'free_delivery') return 'Free Delivery';
  if (row.discount_type === 'flat') return `₹${row.discount} off`;
  return `${row.discount}% off`;
}

export default function AdminOffers() {
  const { data: offers, loading, create, update, remove, refresh } = useCrud(
    'offers',
    '*',
    { orderBy: { column: 'created_at', ascending: false } }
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
      code: row.code ?? '',
      description: row.description ?? '',
      discount: row.discount ?? '',
      discount_type: row.discount_type ?? 'percentage',
      expires: row.expires ? row.expires.slice(0, 10) : '',
      status: row.status ?? 'active',
      min_order: row.min_order ?? '',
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
        code: form.code,
        description: form.description,
        discount: form.discount_type === 'free_delivery' ? null : Number(form.discount),
        discount_type: form.discount_type,
        expires: form.expires || null,
        status: form.status,
        min_order: Number(form.min_order) || 0,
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
          <h1 className="text-3xl font-black">Offers &amp; Coupons</h1>
          <p className="mt-1 text-neutral-500">
            {offers.length} offer{offers.length !== 1 ? 's' : ''} — manage promotions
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
            <Plus size={16} /> Add Offer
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
              { key: 'code', label: 'Code', render: (r) => <span className="font-mono font-bold tracking-wider text-tomato">{r.code}</span> },
              { key: 'description', label: 'Description' },
              { key: 'discount', label: 'Discount', render: (r) => formatDiscount(r) },
              { key: 'min_order', label: 'Min Order', render: (r) => r.min_order ? `₹${r.min_order}` : 'None' },
              {
                key: 'expires', label: 'Expires',
                render: (r) => r.expires ? new Date(r.expires).toLocaleDateString('en-IN') : 'No expiry',
              },
              {
                key: 'status', label: 'Status',
                render: (r) => (
                  <Badge variant={r.status === 'active' ? 'mint' : r.status === 'expired' ? 'tomato' : 'neutral'}>
                    {r.status}
                  </Badge>
                ),
              },
            ]}
            data={offers}
            onEdit={openEdit}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No offers yet. Click 'Add Offer' to create one."
          />
        )}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editRow ? 'Edit Offer' : 'Add Offer'}
      >
        <OfferForm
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
        message={`Delete coupon "${deleteTarget?.code}"? Active users with this code will lose access.`}
        loading={deleting}
      />
    </div>
  );
}
