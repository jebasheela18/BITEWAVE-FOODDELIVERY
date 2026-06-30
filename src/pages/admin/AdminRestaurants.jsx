import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockRestaurants } from "../../data/mockData.js";
import Badge from "../../components/ui/Badge.jsx";

export default function AdminRestaurants() {
  return (
    <div>
      <h1 className="text-3xl font-black">Restaurants</h1>
      <p className="mt-1 text-neutral-500">Manage restaurant listings</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "name", label: "Name" },
            { key: "cuisine", label: "Cuisine", render: (r) => r.cuisine.join(", ") },
            { key: "rating", label: "Rating" },
            { key: "location", label: "Location" },
            { key: "badge", label: "Status", render: (r) => <Badge>{r.badge}</Badge> },
          ]}
          data={mockRestaurants}
        />
      </div>
    </div>
  );
}
