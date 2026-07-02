import { Pencil, Trash2 } from 'lucide-react';

/**
 * Generic admin data table.
 * @param {Array}  columns       - [{ key, label, render? }]
 * @param {Array}  data          - rows
 * @param {string} emptyMessage
 * @param {Function} [onEdit]   - (row) => void  — shows Edit button
 * @param {Function} [onDelete] - (row) => void  — shows Delete button
 */
export default function AdminTable({
  columns,
  data,
  emptyMessage = 'No data',
  onEdit,
  onDelete,
}) {
  const hasActions = onEdit || onDelete;

  if (!data || !data.length) {
    return (
      <p className="rounded-xl bg-neutral-50 p-8 text-center text-sm text-neutral-500">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[1.5rem] bg-white shadow-sm">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-100">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-5 py-4 text-xs font-black uppercase tracking-wide text-neutral-400"
              >
                {col.label}
              </th>
            ))}
            {hasActions && (
              <th className="px-5 py-4 text-xs font-black uppercase tracking-wide text-neutral-400">
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={row.id ?? i}
              className="border-b border-neutral-50 last:border-0 hover:bg-neutral-50/50"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-5 py-4 font-medium text-neutral-700"
                >
                  {col.render ? col.render(row) : row[col.key] ?? '—'}
                </td>
              ))}
              {hasActions && (
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(row)}
                        title="Edit"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition hover:bg-saffron/20 hover:text-saffron"
                      >
                        <Pencil size={14} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        onClick={() => onDelete(row)}
                        title="Delete"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition hover:bg-tomato/10 hover:text-tomato"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ─── Stat Cards ──────────────────────────────────────────────────── */

function StatCard({ label, value, change }) {
  return (
    <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold text-neutral-500">{label}</p>
      <p className="mt-2 text-3xl font-black">{value}</p>
      {change && <p className="mt-1 text-xs font-bold text-mint">{change}</p>}
    </div>
  );
}

export function AdminStats({ stats }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  );
}
