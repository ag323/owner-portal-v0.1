
import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import StatsCard from '../components/StatsCard';
import { supabase } from '../lib/supabaseClient';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ orders: 0, revenue: 0, net: 0 });
  const [property, setProperty] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      // load property (first)
      const { data: props } = await supabase.from('properties').select('*').limit(1);
      const prop = props?.[0] || null;
      setProperty(prop);

      // load revenue
      const { data: orders } = await supabase.from('orders').select('*');
      const revenue = (orders || []).reduce((acc, o) => acc + Number(o.gross_amount || 0), 0);
      const net = (orders || []).reduce((acc, o) => acc + Number(o.net_payout || 0), 0);
      setStats({ orders: orders?.length || 0, revenue, net });
      setLoading(false);
    }
    load();
  }, []);

  return (
    <Layout>
      <h2>Dashboard</h2>
      {property && (
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 18, fontWeight: 600 }}>{property.name}</div>
          <div style={{ marginTop: 6 }}>
            {property.platform_links?.airbnb && <a href={property.platform_links.airbnb} target="_blank" rel="noreferrer">View on Airbnb ↗</a>}
            {' '} | {' '}
            {property.platform_links?.booking && <a href={property.platform_links.booking} target="_blank" rel="noreferrer">View on Booking ↗</a>}
          </div>
        </div>
      )}

      <div style={{ display:'flex', gap: 12, flexWrap:'wrap' }}>
        <StatsCard title="Total Orders" value={stats.orders} />
        <StatsCard title="Gross Revenue" value={`$${stats.revenue.toFixed(2)}`} />
        <StatsCard title="Net Payout" value={`$${stats.net.toFixed(2)}`} />
      </div>

      <div style={{ marginTop: 24 }}>
        <h3>Quick Actions</h3>
        <p>Use Orders / Change History pages to submit price, discount or close-window requests. v0.2 will enable Airbnb OAuth for direct changes.</p>
      </div>
      {loading && <div>Loading…</div>}
    </Layout>
  );
}
