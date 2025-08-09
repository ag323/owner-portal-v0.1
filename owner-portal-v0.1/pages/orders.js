
import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Table from '../components/Table';
import { supabase } from '../lib/supabaseClient';
import dayjs from 'dayjs';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [platform, setPlatform] = useState('all');

  useEffect(() => {
    async function load() {
      let query = supabase.from('orders').select('*').order('check_in', { ascending: false });
      const { data } = await query;
      setOrders(data || []);
    }
    load();
  }, []);

  const filtered = orders.filter(o => platform === 'all' ? true : o.platform === platform);

  const cols = [
    { Header: 'Platform', accessor: 'platform' },
    { Header: 'Guest', accessor: 'guest_name' },
    { Header: 'Check-in', accessor: 'check_in', Cell: (v)=> dayjs(v).format('YYYY-MM-DD') },
    { Header: 'Check-out', accessor: 'check_out', Cell: (v)=> dayjs(v).format('YYYY-MM-DD') },
    { Header: 'Nightly', accessor: 'nightly_rate', Cell: (v)=> `$${Number(v).toFixed(2)}` },
    { Header: 'Nights', accessor: 'nights' },
    { Header: 'Gross', accessor: 'gross_amount', Cell: (v)=> `$${Number(v).toFixed(2)}` },
    { Header: 'Platform Fee', accessor: 'platform_fee', Cell: (v)=> `$${Number(v).toFixed(2)}` },
    { Header: 'Cleaning', accessor: 'cleaning_fee', Cell: (v)=> `$${Number(v).toFixed(2)}` },
    { Header: 'Mgmt Fee', accessor: 'management_fee', Cell: (v)=> `$${Number(v).toFixed(2)}` },
    { Header: 'Net Payout', accessor: 'net_payout', Cell: (v)=> `$${Number(v).toFixed(2)}` },
  ];

  return (
    <Layout>
      <h2>Orders</h2>
      <div style={{ marginBottom: 12 }}>
        <label>Filter by platform: </label>
        <select value={platform} onChange={e=>setPlatform(e.target.value)}>
          <option value="all">All</option>
          <option value="airbnb">Airbnb</option>
          <option value="booking">Booking</option>
        </select>
      </div>
      <Table columns={cols} data={filtered} />
    </Layout>
  );
}
