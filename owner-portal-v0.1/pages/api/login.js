
import { supabase } from '../../../lib/supabaseClient';
import bcrypt from 'bcryptjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).send('Missing email/password');

  const { data, error } = await supabase
    .from('users')
    .select('id, email, password_hash')
    .eq('email', email)
    .limit(1)
    .maybeSingle();

  if (error) return res.status(500).send(error.message);
  if (!data) return res.status(401).send('Invalid credentials');

  const ok = await bcrypt.compare(password, data.password_hash);
  if (!ok) return res.status(401).send('Invalid credentials');

  // super simple auth: set a session cookie (dev-friendly). In production, use JWT or NextAuth.
  res.setHeader('Set-Cookie', 'op_session=ok; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400');
  return res.status(200).json({ ok: true });
}
