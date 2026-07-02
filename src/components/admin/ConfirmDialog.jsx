import { AlertTriangle } from 'lucide-react';
import Button from '../ui/Button.jsx';

/**
 * Confirmation dialog for destructive actions (Delete).
 * @param {boolean} open
 * @param {Function} onConfirm
 * @param {Function} onCancel
 * @param {string} [message]
 * @param {boolean} [loading]
 */
export default function ConfirmDialog({
  open,
  onConfirm,
  onCancel,
  message = 'This action cannot be undone.',
  loading = false,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="alertdialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Dialog */}
      <div className="relative z-10 w-full max-w-sm rounded-[1.75rem] bg-white p-8 shadow-2xl text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
          <AlertTriangle className="text-tomato" size={28} />
        </div>
        <h3 className="text-lg font-black text-neutral-900">Are you sure?</h3>
        <p className="mt-2 text-sm text-neutral-500">{message}</p>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            disabled={loading}
            className="flex-1 rounded-full border border-neutral-200 py-2.5 text-sm font-bold text-neutral-600 transition hover:bg-neutral-50 disabled:opacity-50"
          >
            Cancel
          </button>
          <Button
            variant="primary"
            size="sm"
            onClick={onConfirm}
            disabled={loading}
            className="flex-1"
          >
            {loading ? 'Deleting…' : 'Yes, delete'}
          </Button>
        </div>
      </div>
    </div>
  );
}
