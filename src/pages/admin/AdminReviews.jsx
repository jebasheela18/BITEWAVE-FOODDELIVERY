import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import AdminTable from '../../components/admin/AdminTable.jsx';
import ConfirmDialog from '../../components/admin/ConfirmDialog.jsx';
import Button from '../../components/ui/Button.jsx';
import StarRating from '../../components/ui/StarRating.jsx';
import { useCrud } from '../../hooks/useCrud.js';

export default function AdminReviews() {
  const { data: reviews, loading, remove, refresh } = useCrud(
    'reviews',
    '*, restaurants(name)',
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
          <h1 className="text-3xl font-black">Reviews</h1>
          <p className="mt-1 text-neutral-500">
            {reviews.length} review{reviews.length !== 1 ? 's' : ''} — moderate customer feedback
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
              { key: 'user_id', label: 'Customer', render: (r) => r.user_id ? <span className="font-mono text-xs">{String(r.user_id).slice(0, 8)}…</span> : '—' },
              { key: 'restaurant', label: 'Restaurant', render: (r) => r.restaurants?.name ?? '—' },
              { key: 'rating', label: 'Rating', render: (r) => <StarRating rating={r.rating ?? 0} size={14} /> },
              { key: 'text', label: 'Review', render: (r) => <span className="line-clamp-2 max-w-xs">{r.text}</span> },
              {
                key: 'created_at', label: 'Date',
                render: (r) => r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—',
              },
            ]}
            data={reviews}
            onDelete={(row) => setDeleteTarget(row)}
            emptyMessage="No reviews yet."
          />
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        message="Delete this review? The customer will not be notified."
        loading={deleting}
      />
    </div>
  );
}
