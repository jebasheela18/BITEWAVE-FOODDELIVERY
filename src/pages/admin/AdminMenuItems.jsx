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
  category: '',
  description: '',
  price: '',
  image_url: '',
  restaurant_id: '',
  is_popular: false,
  is_available: true,
};

function MenuItemForm({ value, onChange, restaurants, onSubmit, onCancel, saving }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-2 block text-sm font-bold text-neutral-700">Restaurant</label>
        <select
          required
          className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
          value={value.restaurant_id}
          onChange={(e) => onChange('restaurant_id', e.target.value)}
        >
          <option value="">Select a restaurant…</option>
          {restaurants.map((r) => (
            <option key={r.id} value={r.id}>{r.name}</option>
          ))}
        </select>
      </div>

      <Input
        label="Item Name"
        value={value.name}
        onChange={(e) => onChange('name', e.target.value)}
        required
        placeholder="e.g. Margherita Pizza"
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Category"
          value={value.category}
          onChange={(e) => onChange('category', e.target.value)}
          placeholder="e.g. Pizza, Starters"
        />
        <Input
          label="Price (₹)"
          type="number"
          step="0.01"
          min="0"
          value={value.price}
          onChange={(e) => onChange('price', e.target.value)}
          required
          placeholder="0.00"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-neutral-700">Description</label>
        <textarea
          className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20 resize-none"
          rows={3}
          value={value.description}
          onChange={(e) => onChange('description', e.target.value)}
          placeholder="Short description…"
        />
      </div>

      <Input
        label="Image URL"
        value={value.image_url}
        onChange={(e) => onChange('image_url', e.target.value)}
        placeholder="https://…"
      />

      <div className="flex gap-6 pt-1">
        <label className="flex items-center gap-2 text-sm font-bold text-neutral-700 cursor-pointer">
          <input
            type="checkbox"
            checked={value.is_popular}
            onChange={(e) => onChange('is_popular', e.target.checked)}
            className="h-4 w-4 accent-tomato rounded"
          />
          Popular
        </label>
        <label className="flex items-center gap-2 text-sm font-bold text-neutral-700 cursor-pointer">
          <input
            type="checkbox"
            checked={value.is_available}
            onChange={(e) => onChange('is_available', e.target.checked)}
            className="h-4 w-4 accent-tomato rounded"
          />
          Available
        </label>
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
          {saving ? 'Saving…' : 'Save Item'}
        </Button>
      </div>
    </form>
  );
}

export default function AdminMenuItems() {
  const {
    data: items,
    loading,
    create,
    update,
    remove,
    refresh,
  } = useCrud('menu_items', '*, restaurants(name)', {
    orderBy: { column: 'name', ascending: true },
  });

  const { data: restaurants } = useCrud('restaurants', 'id, name', {
    orderBy: { column: 'name', ascending: true },
  });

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
      category: row.category ?? '',
      description: row.description ?? '',
      price: row.price ?? '',
      image_url: row.image_url ?? '',
      restaurant_id: row.restaurant_id ?? '',
      is_popular: row.is_popular ?? false,
      is_available: row.is_available ?? true,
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
        category: form.category,
        description: form.description,
        price: Number(form.price),
        image_url: form.image_url,
        restaurant_id: form.restaurant_id,
        is_popular: form.is_popular,
        is_available: form.is_available,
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
          <h1 className="text-3xl font-black">Menu Items</h1>
          <p className="mt-1 text-neutral-500">
            {items.length} item{items.length !== 1 ? 's' : ''} across all restaurants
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
            <Plus size={16} /> Add Item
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
              {
                key: 'image_url', label: 'Image', render: (r) =>
                  r.image_url ? (
                    <img src={r.image_url} alt={r.name} className="h-10 w-14 rounded-lg object-cover" />
                  ) : '—',
              },
              { key: 'name', label: 'Item' },
              { key: 'restaurant', label: 'Restaurant', render: (r) => r.restaurants?.name ?? '—' },
              { key: 'category', label: 'Category' },
              { key: 'price', label: 'Price', render: (r) => `₹${Number(r.price).toFixed(2)}` },
              {
                key: 'is_available', label: 'Status', render: (r) =>
                  <Badge variant={r.is_available ? 'mint' : 'neutral'}>
                    {r.is_available ? 'Available' : 'Unavailable'}
                  </Badge>,
              },
              {
                key: 'is_popular', label: 'Popular', render: (r) =>
                  r.is_popular ? <Badge variant="default">🔥 Popular</Badge> : '—',
              },
            ]}
            data={items}
            onEdit={openEdit}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No menu items yet. Click 'Add Item' to create one."
          />
        )}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editRow ? 'Edit Menu Item' : 'Add Menu Item'}
      >
        <MenuItemForm
          value={form}
          onChange={handleChange}
          restaurants={restaurants}
          onSubmit={handleSubmit}
          onCancel={() => setModalOpen(false)}
          saving={saving}
        />
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
        loading={deleting}
      />
    </div>
  );
}
