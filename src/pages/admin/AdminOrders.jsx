import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockAdminOrders } from "../../data/mockData.js";
import Badge from "../../components/ui/Badge.jsx";

export default function AdminOrders() {
  return (
    <div>
      <h1 className="text-3xl font-black">Orders</h1>
      <p className="mt-1 text-neutral-500">Track and manage customer orders</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "id", label: "Order ID" },
            { key: "customer", label: "Customer" },
            { key: "restaurant", label: "Restaurant" },
            { key: "date", label: "Date" },
            { key: "total", label: "Total", render: (r) => `$${r.total}` },
            { key: "status", label: "Status", render: (r) => <Badge variant="tomato">{r.status.replace(/_/g, " ")}</Badge> },
          ]}
          data={mockAdminOrders}
        />
      </div>
    </div>
  );
}
