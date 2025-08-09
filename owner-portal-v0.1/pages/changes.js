
import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import Table from '../components/Table';
import { supabase } from '../lib/supabaseClient';
import dayjs from 'dayjs';

export default function Changes() {
  const [changes, setChanges] = useState([]);
  const [platform, setPlatform] = useState('all');

  useEffect(() => {
    async function load() {
      let { data } = await supabase.from('price_changes').select('*').order('created_at', { ascending: false });
      setChanges(data || []);
    }
    load();
  }, []);

  const filtered = changes.filter(c => platform === 'all' ? true : (c.platform === platform));

  const cols = [
    { Header: 'When', accessor: 'created_at', Cell: (v)=> dayjs(v).format('YYYY-MM-DD HH:mm') },
    { Header: 'Platform', accessor: 'platform' },
    { Header: 'Type', accessor: 'change_type' },
    { Header: 'From', accessor: 'date_from', Cell: (v)=> v ? dayjs(v).format('YYYY-MM-DD') : '' },
    { Header: 'To', accessor: 'date_to', Cell: (v)=> v ? dayjs(v).format('YYYY-MM-DD') : '' },
    { Header: 'Old', accessor: 'old_value' },
    { Header: 'New', accessor: 'new_value' },
    { Header: 'Reason', accessor: 'reason' },
    { Header: 'By', accessor: 'changed_by' },
  ];

  return (
    <Layout>
      <h2>Change History</h2>
      <div style={{ marginBottom: 12 }}>
        <label>Filter by: </label>
        <select value={platform} onChange={e=>setPlatform(e.target.value)}>
          <option value="all">All</option>
          <option value="airbnb">airbnb</option>
          <option value="booking">booking</option>
          <option value="both">both</option>
        </select>
      </div>
      <Table columns={cols} data={filtered} />
    </Layout>
  );
}
