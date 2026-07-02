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
  description: '',
  image_url: '',
  accent: 'from-tomato to-saffron',
  badge: '',
  rating: '',
  review_count: '',
  price_level: '2',
  delivery_time_min: '',
  delivery_time_max: '',
  location: '',
  cuisine: '', // comma-separated, stored in restaurant_cuisines
};

function RestaurantForm({ value, onChange, onSubmit, onCancel, saving }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="Restaurant Name"
        value={value.name}
        onChange={(e) => onChange('name', e.target.value)}
        required
        placeholder="e.g. Bombay Brasserie"
      />
      <div>
        <label className="mb-2 block text-sm font-bold text-neutral-700">Description</label>
        <textarea
          className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20 resize-none"
          rows={3}
          value={value.description}
          onChange={(e) => onChange('description', e.target.value)}
          placeholder="Short description of the restaurant…"
        />
      </div>
      <Input
        label="Image URL"
        value={value.image_url}
        onChange={(e) => onChange('image_url', e.target.value)}
        placeholder="https://…"
      />
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Location"
          value={value.location}
          onChange={(e) => onChange('location', e.target.value)}
          placeholder="e.g. Chennai"
        />
        <Input
          label="Badge"
          value={value.badge}
          onChange={(e) => onChange('badge', e.target.value)}
          placeholder="e.g. Popular"
        />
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
        />
        <Input
          label="Review Count"
          type="number"
          min="0"
          value={value.review_count}
          onChange={(e) => onChange('review_count', e.target.value)}
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="mb-2 block text-sm font-bold text-neutral-700">Price Level</label>
          <select
            className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium outline-none transition focus:border-tomato focus:ring-2 focus:ring-tomato/20"
            value={value.price_level}
            onChange={(e) => onChange('price_level', e.target.value)}
          >
            <option value="1">₹</option>
            <option value="2">₹₹</option>
            <option value="3">₹₹₹</option>
          </select>
        </div>
        <Input
          label="Min Delivery (min)"
          type="number"
          min="0"
          value={value.delivery_time_min}
          onChange={(e) => onChange('delivery_time_min', e.target.value)}
        />
        <Input
          label="Max Delivery (min)"
          type="number"
          min="0"
          value={value.delivery_time_max}
          onChange={(e) => onChange('delivery_time_max', e.target.value)}
        />
      </div>
      <Input
        label="Cuisines (comma-separated)"
        value={value.cuisine}
        onChange={(e) => onChange('cuisine', e.target.value)}
        placeholder="e.g. Indian, Chinese"
      />
      <Input
        label="Accent Gradient (Tailwind)"
        value={value.accent}
        onChange={(e) => onChange('accent', e.target.value)}
        placeholder="e.g. from-tomato to-saffron"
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
          {saving ? 'Saving…' : 'Save Restaurant'}
        </Button>
      </div>
    </form>
  );
}

export default function AdminRestaurants() {
  const { data: restaurants, loading, create, update, remove, refresh } = useCrud(
    'restaurants',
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
      description: row.description ?? '',
      image_url: row.image_url ?? '',
      accent: row.accent ?? '',
      badge: row.badge ?? '',
      rating: row.rating ?? '',
      review_count: row.review_count ?? '',
      price_level: String(row.price_level ?? 2),
      delivery_time_min: row.delivery_time_min ?? '',
      delivery_time_max: row.delivery_time_max ?? '',
      location: row.location ?? '',
      cuisine: '', // cuisines come from related table — editable separately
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
        description: form.description,
        image_url: form.image_url,
        accent: form.accent,
        badge: form.badge,
        rating: Number(form.rating) || null,
        review_count: Number(form.review_count) || 0,
        price_level: Number(form.price_level) || 2,
        delivery_time_min: Number(form.delivery_time_min) || null,
        delivery_time_max: Number(form.delivery_time_max) || null,
        location: form.location,
        is_chennai: true,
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
          <h1 className="text-3xl font-black">Restaurants</h1>
          <p className="mt-1 text-neutral-500">
            {restaurants.length} restaurant{restaurants.length !== 1 ? 's' : ''} — manage listings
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
            <Plus size={16} /> Add Restaurant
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
              { key: 'image_url', label: 'Image', render: (r) => r.image_url ? (
                <img src={r.image_url} alt={r.name} className="h-10 w-14 rounded-lg object-cover" />
              ) : '—' },
              { key: 'name', label: 'Name' },
              { key: 'location', label: 'Location' },
              { key: 'rating', label: 'Rating', render: (r) => r.rating ? `⭐ ${r.rating}` : '—' },
              { key: 'price_level', label: 'Price', render: (r) => '₹'.repeat(r.price_level ?? 1) },
              { key: 'badge', label: 'Badge', render: (r) => r.badge ? <Badge>{r.badge}</Badge> : '—' },
              {
                key: 'delivery', label: 'Delivery',
                render: (r) => r.delivery_time_min ? `${r.delivery_time_min}–${r.delivery_time_max} min` : '—',
              },
            ]}
            data={restaurants}
            onEdit={openEdit}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No restaurants yet. Click 'Add Restaurant' to create one."
          />
        )}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editRow ? 'Edit Restaurant' : 'Add Restaurant'}
      >
        <RestaurantForm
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
        message={`Delete "${deleteTarget?.name}"? This will also remove all related menu items and reviews.`}
        loading={deleting}
      />
    </div>
  );
}
