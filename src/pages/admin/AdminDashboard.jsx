import { useEffect, useState } from 'react';
import { AdminStats } from '../../components/admin/AdminTable.jsx';
import AdminTable from '../../components/admin/AdminTable.jsx';
import Badge from '../../components/ui/Badge.jsx';
import { supabase } from '../../supabaseClient.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState([
    { label: 'Total Orders', value: '…', change: '' },
    { label: 'Restaurants', value: '…', change: '' },
    { label: 'Menu Items', value: '…', change: '' },
    { label: 'Delivery Partners', value: '…', change: '' },
  ]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const [
        { count: orderCount },
        { count: restaurantCount },
        { count: menuCount },
        { count: partnerCount },
      ] = await Promise.all([
        supabase.from('orders').select('*', { count: 'exact', head: true }),
        supabase.from('restaurants').select('*', { count: 'exact', head: true }),
        supabase.from('menu_items').select('*', { count: 'exact', head: true }),
        supabase.from('delivery_partners').select('*', { count: 'exact', head: true }),
      ]);

      setStats([
        { label: 'Total Orders', value: orderCount ?? 0, change: 'Live from Supabase' },
        { label: 'Restaurants', value: restaurantCount ?? 0, change: 'Active listings' },
        { label: 'Menu Items', value: menuCount ?? 0, change: 'Across all restaurants' },
        { label: 'Delivery Partners', value: partnerCount ?? 0, change: 'Registered riders' },
      ]);
    }

    async function loadRecentOrders() {
      setLoadingOrders(true);
      const { data } = await supabase
        .from('orders')
        .select('*, restaurants(name)')
        .order('created_at', { ascending: false })
        .limit(10);
      setRecentOrders(data ?? []);
      setLoadingOrders(false);
    }

    loadStats();
    loadRecentOrders();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-black">Dashboard</h1>
      <p className="mt-1 text-neutral-500">Live overview — all data from Supabase</p>

      <div className="mt-8">
        <AdminStats stats={stats} />
      </div>

      <h2 className="mt-10 text-xl font-black">Recent Orders</h2>
      <div className="mt-4">
        {loadingOrders ? (
          <p className="rounded-xl bg-neutral-50 p-8 text-center text-sm text-neutral-400 animate-pulse">
            Loading orders…
          </p>
        ) : (
          <AdminTable
            columns={[
              { key: 'id', label: 'Order ID', render: (r) => <span className="font-mono text-xs">{r.id.slice(0, 8)}…</span> },
              { key: 'customer_name', label: 'Customer', render: (r) => r.customer_name ?? '—' },
              { key: 'restaurant', label: 'Restaurant', render: (r) => r.restaurants?.name ?? '—' },
              { key: 'total', label: 'Total', render: (r) => r.total != null ? `₹${Number(r.total).toFixed(2)}` : '—' },
              {
                key: 'status', label: 'Status', render: (r) => (
                  <Badge variant={r.status === 'delivered' ? 'mint' : r.status === 'cancelled' ? 'tomato' : 'default'}>
                    {r.status ?? 'unknown'}
                  </Badge>
                ),
              },
              { key: 'created_at', label: 'Date', render: (r) => r.created_at ? new Date(r.created_at).toLocaleDateString() : '—' },
            ]}
            data={recentOrders}
            emptyMessage="No orders yet"
          />
        )}
      </div>
    </div>
  );
}
