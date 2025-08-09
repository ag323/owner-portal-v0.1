
import { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { supabase } from '../lib/supabaseClient';
import dayjs from 'dayjs';

export default function ChangeLog() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('update_log').select('*').order('created_at', { ascending: false });
      setLogs(data || []);
    }
    load();
  }, []);

  return (
    <Layout>
      <h2>Update Log</h2>
      <ul>
        {logs.map(l => (
          <li key={l.id} style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600 }}>{l.version} • {dayjs(l.created_at).format('YYYY-MM-DD')}</div>
            <div style={{ whiteSpace: 'pre-wrap' }}>{l.notes}</div>
          </li>
        ))}
      </ul>
    </Layout>
  );
}
