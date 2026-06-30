export default function AdminTable({ columns, data, emptyMessage = "No data" }) {
  if (!data.length) {
    return <p className="rounded-xl bg-neutral-50 p-8 text-center text-sm text-neutral-500">{emptyMessage}</p>;
  }

  return (
    <div className="overflow-x-auto rounded-[1.5rem] bg-white shadow-sm">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-100">
            {columns.map((col) => (
              <th key={col.key} className="px-5 py-4 text-xs font-black uppercase tracking-wide text-neutral-400">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={row.id ?? i} className="border-b border-neutral-50 last:border-0 hover:bg-neutral-50/50">
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-4 font-medium text-neutral-700">
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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
