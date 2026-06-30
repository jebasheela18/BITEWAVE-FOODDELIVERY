import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockOffers } from "../../data/mockData.js";
import Badge from "../../components/ui/Badge.jsx";

export default function AdminOffers() {
  return (
    <div>
      <h1 className="text-3xl font-black">Offers & Coupons</h1>
      <p className="mt-1 text-neutral-500">Manage promotional codes</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "code", label: "Code" },
            { key: "description", label: "Description" },
            { key: "discount", label: "Discount" },
            { key: "expires", label: "Expires" },
            { key: "status", label: "Status", render: (r) => <Badge variant="mint">{r.status}</Badge> },
          ]}
          data={mockOffers}
        />
      </div>
    </div>
  );
}
