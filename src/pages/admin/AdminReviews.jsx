import AdminTable from "../../components/admin/AdminTable.jsx";
import { mockAdminReviews } from "../../data/mockData.js";
import StarRating from "../../components/ui/StarRating.jsx";

export default function AdminReviews() {
  return (
    <div>
      <h1 className="text-3xl font-black">Reviews</h1>
      <p className="mt-1 text-neutral-500">Moderate customer feedback</p>
      <div className="mt-6">
        <AdminTable
          columns={[
            { key: "user", label: "Customer" },
            { key: "restaurant", label: "Restaurant" },
            { key: "rating", label: "Rating", render: (r) => <StarRating rating={r.rating} size={14} /> },
            { key: "text", label: "Review", render: (r) => <span className="line-clamp-2 max-w-xs">{r.text}</span> },
            { key: "date", label: "Date" },
          ]}
          data={mockAdminReviews}
        />
      </div>
    </div>
  );
}
