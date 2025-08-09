
import Link from 'next/link';
import Nav from './Nav';

export default function Layout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial' }}>
      <Nav />
      <main style={{ flex: 1, padding: '24px' }}>{children}</main>
    </div>
  );
}
