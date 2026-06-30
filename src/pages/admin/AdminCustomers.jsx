import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockUsers } from "../../data/mockData.js";

export default function AdminCustomers() {
  const customers = mockUsers.filter((u) => u.role === "customer");

  return (
    <div>
      <h1 className="text-3xl font-black">Customers</h1>
      <p className="mt-1 text-neutral-500">{customers.length} registered customers</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "name", label: "Name" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Phone" },
            { key: "addresses", label: "Addresses", render: (r) => r.addresses.length },
          ]}
          data={customers}
        />
      </div>
    </div>
  );
}
