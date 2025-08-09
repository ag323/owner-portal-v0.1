
import Link from 'next/link';

const navItem = { padding: '10px 14px', borderRadius: 10, marginBottom: 6, display: 'block', textDecoration: 'none', color: '#111' };

export default function Nav() {
  return (
    <aside style={{ width: 260, borderRight: '1px solid #eee', padding: 16 }}>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
        {process.env.NEXT_PUBLIC_APP_NAME || 'Owner Portal'}
      </div>
      <nav>
        <Link href="/dashboard" style={navItem}>🏠 Dashboard</Link>
        <Link href="/orders" style={navItem}>📆 Orders</Link>
        <Link href="/changes" style={navItem}>📝 Change History</Link>
        <Link href="/changelog" style={navItem}>🔧 Update Log</Link>
        <Link href="/" style={navItem}>🔒 Logout</Link>
      </nav>
    </aside>
  );
}
