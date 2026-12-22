import { neon } from '@neondatabase/serverless';
import { getUserId } from '../lib/session.js';

const toBook = (row) => ({
  ...row,
  sellerName: row.seller_name,
  sellerEmail: row.seller_email,
  sellerPhone: row.seller_phone,
  sellerCollege: row.seller_college,
  datePosted: row.created_at,
  isUserListing: row.is_user_listing === true
});

export default async function handler(req, res) {
  if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) {
    return res.status(503).json({ error: 'Database service is not configured' });
  }
  const sql = neon(process.env.DATABASE_URL);

  try {
    if (req.method === 'GET') {
      const viewerId = getUserId(req);
      const q = String(req.query?.q || '').trim();
      const category = String(req.query?.category || '').trim();
      const area = String(req.query?.area || '').trim();
      const rows = await sql`
        SELECT b.id, b.title, b.author, b.publication, b.edition, b.category,
          b.subject, b.condition, b.price, b.description, b.image_url, b.images,
          b.area, b.college, b.status, b.created_at,
          u.name AS seller_name, u.email AS seller_email, u.phone AS seller_phone,
          u.college AS seller_college, (b.seller_id = ${viewerId}) AS is_user_listing
        FROM books b JOIN users u ON u.id = b.seller_id
        WHERE b.status = 'active'
          AND (${q} = '' OR b.title ILIKE ${'%' + q + '%'} OR COALESCE(b.author, '') ILIKE ${'%' + q + '%'})
          AND (${category} = '' OR b.category = ${category})
          AND (${area} = '' OR b.area = ${area})
        ORDER BY b.created_at DESC LIMIT 100
      `;
      return res.status(200).json({ books: rows.map(toBook) });
    }

    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ error: 'Please log in to manage listings' });

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const title = String(body.title || '').trim();
      const area = String(body.area || '').trim();
      const condition = String(body.condition || '').trim();
      const price = Number(body.price);
      if (!title || !area || !condition || !Number.isFinite(price) || price < 0) {
        return res.status(400).json({ error: 'Title, condition, area and a valid price are required' });
      }
      const images = Array.isArray(body.images) ? body.images.slice(0, 5) : [];
      const rows = await sql`
        INSERT INTO books (seller_id, title, author, publication, edition, category, subject,
          condition, price, description, image_url, images, area, college)
        VALUES (${userId}, ${title}, ${body.author || null}, ${body.publication || null},
          ${body.edition || null}, ${body.category || 'Other'}, ${body.subject || null},
          ${condition}, ${price}, ${body.description || null}, ${images[0] || null},
          ${JSON.stringify(images)}::jsonb, ${area}, ${body.college || null})
        RETURNING *
      `;
      return res.status(201).json({ book: rows[0] });
    }

    if (req.method === 'PATCH') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
      const id = String(body.id || '');
      if (!id) return res.status(400).json({ error: 'Listing id is required' });

      // Status-only updates are used by the Mark as Sold action.
      if (body.status !== undefined) {
        const status = String(body.status);
        if (!['active', 'sold', 'removed'].includes(status)) {
          return res.status(400).json({ error: 'Invalid listing status' });
        }
        const rows = await sql`
          UPDATE books SET status = ${status}, updated_at = now()
          WHERE id = ${id} AND seller_id = ${userId}
          RETURNING id, status, updated_at
        `;
        if (!rows[0]) return res.status(404).json({ error: 'Listing not found' });
        return res.status(200).json({ book: rows[0] });
      }

      const title = String(body.title || '').trim();
      const area = String(body.area || '').trim();
      const condition = String(body.condition || '').trim();
      const price = Number(body.price);
      if (!title || !area || !condition || !Number.isFinite(price) || price < 0) {
        return res.status(400).json({ error: 'Title, condition, area and a valid price are required' });
      }
      const author = String(body.author || '').trim();
      const category = String(body.category || 'Other').trim();
      const description = String(body.description || '').trim();
      const rows = await sql`
        UPDATE books
        SET title = ${title}, author = ${author || null},
            category = ${category}, condition = ${condition}, area = ${area},
            price = ${price}, description = ${description || null},
            updated_at = now()
        WHERE id = ${id} AND seller_id = ${userId} AND status <> 'removed'
        RETURNING *
      `;
      if (!rows[0]) return res.status(404).json({ error: 'Listing not found' });
      return res.status(200).json({ book: rows[0] });
    }

    if (req.method === 'DELETE') {
      const id = String(req.query?.id || '');
      if (!id) return res.status(400).json({ error: 'Listing id is required' });
      const rows = await sql`UPDATE books SET status = 'removed', updated_at = now() WHERE id = ${id} AND seller_id = ${userId} RETURNING id`;
      if (!rows[0]) return res.status(404).json({ error: 'Listing not found' });
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('BookBridge books request failed:', error);
    return res.status(500).json({ error: 'Unable to process book listing request' });
  }
}
