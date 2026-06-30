import { AdminStats } from "../../components/admin/AdminTable.jsx";
import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockAdminOrders, mockRestaurants } from "../../data/mockData.js";
import Badge from "../../components/ui/Badge.jsx";

export default function AdminDashboard() {
  const stats = [
    { label: "Total orders", value: "1,248", change: "+12% this week" },
    { label: "Restaurants", value: mockRestaurants.length, change: "6 active" },
    { label: "Revenue", value: "$48.2k", change: "+8% this month" },
    { label: "Customers", value: "3,420", change: "+156 new" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-black">Dashboard</h1>
      <p className="mt-1 text-neutral-500">Overview of your food delivery platform</p>
      <div className="mt-8">
        <AdminStats stats={stats} />
      </div>
      <h2 className="mt-10 text-xl font-black">Recent orders</h2>
      <div className="mt-4">
        <AdminTable
          columns={[
            { key: "id", label: "Order" },
            { key: "customer", label: "Customer" },
            { key: "restaurant", label: "Restaurant" },
            { key: "total", label: "Total", render: (r) => `$${r.total}` },
            { key: "status", label: "Status", render: (r) => <Badge variant={r.status === "delivered" ? "mint" : "tomato"}>{r.status}</Badge> },
          ]}
          data={mockAdminOrders}
        />
      </div>
    </div>
  );
}
