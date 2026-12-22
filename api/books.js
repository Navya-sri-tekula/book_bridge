import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!process.env.DATABASE_URL) {
    return res.status(503).json({ error: 'Database is not configured' });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`
      SELECT
        b.id, b.title, b.author, b.publication, b.edition, b.category,
        b.subject, b.condition, b.price, b.description, b.image_url,
        b.images, b.area, b.college, b.status, b.created_at,
        u.name AS seller_name, u.email AS seller_email,
        u.phone AS seller_phone, u.college AS seller_college
      FROM books b
      LEFT JOIN users u ON u.id = b.seller_id
      WHERE LOWER(COALESCE(b.status, 'active')) = 'active'
      ORDER BY b.created_at DESC
      LIMIT 100
    `;

    return res.status(200).json({ books: rows });
  } catch (error) {
    console.error('BookBridge books query failed:', error);
    return res.status(500).json({ error: 'Unable to load book listings' });
  }
}
