import { neon } from '@neondatabase/serverless';
import { getUserId } from '../lib/session.js';

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) return res.status(503).json({ error: 'Messaging service is not configured' });
  const userId = getUserId(req);
  if (!userId) return res.status(401).json({ error: 'Please log in to access messages' });
  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const conversationId = String(req.query?.conversationId || '');
      if (conversationId) {
        const allowed = await sql`SELECT id FROM conversations WHERE id = ${conversationId} AND (buyer_id = ${userId} OR seller_id = ${userId}) LIMIT 1`;
        if (!allowed[0]) return res.status(404).json({ error: 'Conversation not found' });
        const messages = await sql`
          SELECT m.id, m.body, m.created_at, m.sender_id, u.name AS sender_name
          FROM messages m JOIN users u ON u.id = m.sender_id
          WHERE m.conversation_id = ${conversationId}
          ORDER BY m.created_at ASC LIMIT 300
        `;
        return res.status(200).json({ messages });
      }
      const conversations = await sql`
        SELECT c.id, c.book_id, c.buyer_id, c.seller_id, c.created_at,
          b.title AS book_title, b.image_url,
          CASE WHEN c.buyer_id = ${userId} THEN seller.name ELSE buyer.name END AS other_name,
          (SELECT body FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) AS last_message,
          (SELECT created_at FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1) AS last_message_at
        FROM conversations c
        JOIN books b ON b.id = c.book_id
        JOIN users buyer ON buyer.id = c.buyer_id
        JOIN users seller ON seller.id = c.seller_id
        WHERE c.buyer_id = ${userId} OR c.seller_id = ${userId}
        ORDER BY COALESCE((SELECT created_at FROM messages WHERE conversation_id = c.id ORDER BY created_at DESC LIMIT 1), c.created_at) DESC
        LIMIT 100
      `;
      return res.status(200).json({ conversations });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      let conversationId = String(body.conversationId || '');
      const bookId = String(body.bookId || '');
      const message = String(body.message || '').trim();
      if (!message || message.length > 2000) return res.status(400).json({ error: 'A message (up to 2,000 characters) is required' });

      if (!conversationId && bookId) {
        const books = await sql`SELECT id, seller_id FROM books WHERE id = ${bookId} AND status = 'active' LIMIT 1`;
        if (!books[0]) return res.status(404).json({ error: 'This book is no longer available' });
        if (books[0].seller_id === userId) return res.status(400).json({ error: 'You cannot message yourself about your own listing' });
        const conversations = await sql`
          INSERT INTO conversations (book_id, buyer_id, seller_id)
          VALUES (${bookId}, ${userId}, ${books[0].seller_id})
          ON CONFLICT (book_id, buyer_id) DO UPDATE SET seller_id = EXCLUDED.seller_id
          RETURNING id
        `;
        conversationId = conversations[0].id;
      }
      if (!conversationId) return res.status(400).json({ error: 'Book or conversation is required' });
      const allowed = await sql`SELECT id FROM conversations WHERE id = ${conversationId} AND (buyer_id = ${userId} OR seller_id = ${userId}) LIMIT 1`;
      if (!allowed[0]) return res.status(404).json({ error: 'Conversation not found' });
      const rows = await sql`
        INSERT INTO messages (conversation_id, sender_id, body)
        VALUES (${conversationId}, ${userId}, ${message})
        RETURNING id, body, created_at, sender_id
      `;
      return res.status(201).json({ message: rows[0], conversationId });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('BookBridge messaging request failed:', error);
    return res.status(500).json({ error: 'Unable to process messaging request' });
  }
}
