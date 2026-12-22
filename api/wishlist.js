import { neon } from '@neondatabase/serverless';
import { getUserId } from '../lib/session.js';

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) return res.status(503).json({ error: 'Wishlist service is not configured' });
  const userId = getUserId(req);
  if (!userId) return res.status(401).json({ error: 'Please log in to use your wishlist' });
  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const rows = await sql`SELECT book_id FROM wishlists WHERE user_id = ${userId} ORDER BY created_at DESC`;
      return res.status(200).json({ bookIds: rows.map((row) => row.book_id) });
    }
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const bookId = String(body.bookId || '');
    if (!bookId) return res.status(400).json({ error: 'Book id is required' });

    if (req.method === 'POST') {
      const rows = await sql`INSERT INTO wishlists (user_id, book_id) SELECT ${userId}, id FROM books WHERE id = ${bookId} AND status = 'active' ON CONFLICT (user_id, book_id) DO NOTHING RETURNING book_id`;
      if (!rows[0]) {
        const exists = await sql`SELECT 1 FROM books WHERE id = ${bookId} AND status = 'active' LIMIT 1`;
        if (!exists[0]) return res.status(404).json({ error: 'Book listing not found' });
      }
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      await sql`DELETE FROM wishlists WHERE user_id = ${userId} AND book_id = ${bookId}`;
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('BookBridge wishlist request failed:', error);
    return res.status(500).json({ error: 'Unable to update wishlist' });
  }
}
