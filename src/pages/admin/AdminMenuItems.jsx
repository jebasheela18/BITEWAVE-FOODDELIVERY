import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockRestaurants } from "../../data/mockData.js";

const menuItems = mockRestaurants.flatMap((r) =>
  r.menu.map((item) => ({ ...item, restaurant: r.name, restaurantId: r.id }))
);

export default function AdminMenuItems() {
  return (
    <div>
      <h1 className="text-3xl font-black">Menu Items</h1>
      <p className="mt-1 text-neutral-500">{menuItems.length} items across all restaurants</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "name", label: "Item" },
            { key: "restaurant", label: "Restaurant" },
            { key: "category", label: "Category" },
            { key: "price", label: "Price", render: (r) => `$${r.price}` },
          ]}
          data={menuItems}
        />
      </div>
    </div>
  );
}
