import { neon } from '@neondatabase/serverless';
import { getUserId } from '../lib/session.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) return res.status(503).json({ error: 'Messaging service is not configured' });
  const buyerId = getUserId(req);
  if (!buyerId) return res.status(401).json({ error: 'Please log in before contacting a seller' });

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const bookId = String(body.bookId || '');
    const message = String(body.message || '').trim();
    if (!bookId || !message || message.length > 2000) return res.status(400).json({ error: 'A book and a message (up to 2,000 characters) are required' });

    const sql = neon(process.env.DATABASE_URL);
    const books = await sql`SELECT id, seller_id FROM books WHERE id = ${bookId} AND status = 'active' LIMIT 1`;
    if (!books[0]) return res.status(404).json({ error: 'This book is no longer available' });
    if (books[0].seller_id === buyerId) return res.status(400).json({ error: 'You cannot message yourself about your own listing' });

    const conversations = await sql`
      INSERT INTO conversations (book_id, buyer_id, seller_id)
      VALUES (${bookId}, ${buyerId}, ${books[0].seller_id})
      ON CONFLICT (book_id, buyer_id) DO UPDATE SET seller_id = EXCLUDED.seller_id
      RETURNING id
    `;
    await sql`INSERT INTO messages (conversation_id, sender_id, body) VALUES (${conversations[0].id}, ${buyerId}, ${message})`;
    return res.status(201).json({ ok: true, conversationId: conversations[0].id });
  } catch (error) {
    console.error('BookBridge message request failed:', error);
    return res.status(500).json({ error: 'Unable to send your message' });
  }
}
