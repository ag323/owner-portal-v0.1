
import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) throw new Error(await res.text());
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh' }}>
      <form onSubmit={handleSubmit} style={{ width: 360, border: '1px solid #eee', padding: 24, borderRadius: 12 }}>
        <h2 style={{ marginTop: 0 }}>Login to {process.env.NEXT_PUBLIC_APP_NAME || 'Owner Portal'}</h2>
        <label>Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="email" type="email" required style={{ width:'100%', padding:8, margin:'6px 0 12px', border:'1px solid #ddd', borderRadius:8 }}/>
        <label>Password</label>
        <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" type="password" required style={{ width:'100%', padding:8, margin:'6px 0 12px', border:'1px solid #ddd', borderRadius:8 }}/>
        <button type="submit" disabled={loading} style={{ width:'100%', padding:10, border:'none', background:'#111', color:'#fff', borderRadius:10 }}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        {error && <div style={{ color:'crimson', marginTop:10 }}>{error}</div>}
      </form>
    </div>
  );
}
