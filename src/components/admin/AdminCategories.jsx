import { useState } from 'react';
import { Plus, RefreshCw, GripVertical } from 'lucide-react';
import AdminTable from '../../components/admin/AdminTable.jsx';
import AdminModal from '../../components/admin/AdminModal.jsx';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { useCrud } from '../../hooks/useCrud.js';

// Tailwind color classes a category can be tagged with — shown as a small
// preview swatch in the form and as a Badge in the table.
const COLOR_OPTIONS = [
  { value: 'bg-tomato/10 text-tomato', label: 'Tomato' },
  { value: 'bg-saffron/10 text-saffron', label: 'Saffron' },
  { value: 'bg-mint/10 text-mint', label: 'Mint' },
  { value: 'bg-neutral-200 text-neutral-700', label: 'Neutral' },
  { value: 'bg-blue-100 text-blue-700', label: 'Blue' },
  { value: 'bg-purple-100 text-purple-700', label: 'Purple' },
];

const EMPTY_FORM = {
  name: '',
  icon: '',
  color_class: COLOR_OPTIONS[0].value,
  display_order: '',
};

function CategoryForm({ value, onChange, onSubmit, onCancel, saving }) {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input
        label="Name"
        value={value.name}
        onChange={(e) => onChange('name', e.target.value)}
        required
        placeholder="e.g. Desserts"
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Icon (emoji or icon name)"
          value={value.icon}
          onChange={(e) => onChange('icon', e.target.value)}
          placeholder="🍰"
        />
        <Input
          label="Display Order"
          type="number"
          min="0"
          value={value.display_order}
          onChange={(e) => onChange('display_order', e.target.value)}
          placeholder="0"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-bold text-neutral-700">Color</label>
        <div className="grid grid-cols-3 gap-2">
          {COLOR_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('color_class', opt.value)}
              className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${opt.value} ${
                value.color_class === opt.value
                  ? 'border-neutral-900 ring-2 ring-neutral-900/20'
                  : 'border-transparent'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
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
          {saving ? 'Saving…' : 'Save Category'}
        </Button>
      </div>
    </form>
  );
}

export default function AdminCategories() {
  const { data: categories, loading, create, update, remove, refresh } = useCrud(
    'categories',
    '*',
    { orderBy: { column: 'display_order', ascending: true } }
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  function openAdd() {
    setEditRow(null);
    setForm({ ...EMPTY_FORM, display_order: categories.length });
    setModalOpen(true);
  }

  function openEdit(row) {
    setEditRow(row);
    setForm({
      name: row.name ?? '',
      icon: row.icon ?? '',
      color_class: row.color_class ?? COLOR_OPTIONS[0].value,
      display_order: row.display_order ?? 0,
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
        name: form.name.trim(),
        icon: form.icon.trim() || null,
        color_class: form.color_class || null,
        display_order: Number(form.display_order) || 0,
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
          <h1 className="text-3xl font-black">Categories</h1>
          <p className="mt-1 text-neutral-500">
            {categories.length} categor{categories.length !== 1 ? 'ies' : 'y'} — organize your menu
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
            <Plus size={16} /> Add Category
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
                key: 'display_order',
                label: 'Order',
                render: (r) => (
                  <span className="inline-flex items-center gap-1 text-neutral-400">
                    <GripVertical size={14} /> {r.display_order}
                  </span>
                ),
              },
              {
                key: 'name',
                label: 'Category',
                render: (r) => (
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-black ${
                      r.color_class || 'bg-neutral-100 text-neutral-700'
                    }`}
                  >
                    {r.icon ? `${r.icon} ` : ''}
                    {r.name}
                  </span>
                ),
              },
              { key: 'icon', label: 'Icon', render: (r) => r.icon ?? '—' },
              {
                key: 'created_at',
                label: 'Created',
                render: (r) => (r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—'),
              },
            ]}
            data={categories}
            onEdit={openEdit}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No categories yet. Click 'Add Category' to create one."
          />
        )}
      </div>

      <AdminModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editRow ? 'Edit Category' : 'Add Category'}
      >
        <CategoryForm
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
        message={`Delete category "${deleteTarget?.name}"? Menu items using this category may be left unassigned.`}
        loading={deleting}
      />
    </div>
  );
}
