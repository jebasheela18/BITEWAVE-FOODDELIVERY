import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockDeliveryPartners } from "../../data/mockData.js";
import Badge from "../../components/ui/Badge.jsx";

export default function AdminDeliveryPartners() {
  return (
    <div>
      <h1 className="text-3xl font-black">Delivery Partners</h1>
      <p className="mt-1 text-neutral-500">Manage riders and drivers</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "name", label: "Name" },
            { key: "vehicle", label: "Vehicle" },
            { key: "rating", label: "Rating" },
            { key: "deliveries", label: "Deliveries" },
            { key: "status", label: "Status", render: (r) => (
              <Badge variant={r.status === "active" ? "mint" : "neutral"}>{r.status}</Badge>
            )},
          ]}
          data={mockDeliveryPartners}
        />
      </div>
    </div>
  );
}
