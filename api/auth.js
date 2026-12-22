import { neon } from '@neondatabase/serverless';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { clearSession, getUserId, setSession } from '../lib/session.js';

const publicUser = (user) => ({
  id: user.id, name: user.name, email: user.email, phone: user.phone,
  college: user.college, area: user.area, created_at: user.created_at
});

function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  const [scheme, salt, expected] = String(stored || '').split(':');
  if (scheme !== 'scrypt' || !salt || !expected) return false;
  const actual = scryptSync(password, salt, 64);
  const expectedBuffer = Buffer.from(expected, 'hex');
  return actual.length === expectedBuffer.length && timingSafeEqual(actual, expectedBuffer);
}

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) {
    return res.status(503).json({ error: 'Authentication service is not configured' });
  }
  const sql = neon(process.env.DATABASE_URL);

  if (req.method === 'GET') {
    const userId = getUserId(req);
    if (!userId) return res.status(200).json({ user: null });
    const rows = await sql`SELECT id, name, email, phone, college, area, created_at FROM users WHERE id = ${userId} LIMIT 1`;
    return res.status(200).json({ user: rows[0] || null });
  }

  if (req.method === 'DELETE') {
    clearSession(res);
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const action = body.action;
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
      return res.status(400).json({ error: 'Enter a valid email and a password with at least 8 characters' });
    }

    if (action === 'register') {
      const name = String(body.name || '').trim();
      if (!name) return res.status(400).json({ error: 'Name is required' });
      const rows = await sql`
        INSERT INTO users (name, email, password_hash, phone, college, area)
        VALUES (${name}, ${email}, ${hashPassword(password)}, ${body.phone || null}, ${body.college || null}, ${body.area || null})
        ON CONFLICT (email) DO NOTHING
        RETURNING id, name, email, phone, college, area, created_at
      `;
      if (!rows[0]) return res.status(409).json({ error: 'An account with this email already exists' });
      setSession(res, rows[0].id);
      return res.status(201).json({ user: rows[0] });
    }

    if (action === 'login') {
      const rows = await sql`SELECT id, name, email, phone, college, area, password_hash, created_at FROM users WHERE email = ${email} LIMIT 1`;
      if (!rows[0] || !verifyPassword(password, rows[0].password_hash)) {
        return res.status(401).json({ error: 'Email or password is incorrect' });
      }
      setSession(res, rows[0].id);
      const { password_hash, ...user } = rows[0];
      return res.status(200).json({ user });
    }

    return res.status(400).json({ error: 'Unsupported authentication action' });
  } catch (error) {
    console.error('BookBridge auth request failed:', error);
    return res.status(500).json({ error: 'Authentication request failed' });
  }
}
