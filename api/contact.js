const { neon } = require('@neondatabase/serverless');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, phone, type, message } = req.body || {};
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Missing fields' });
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    await sql`
      INSERT INTO messages (name, phone, topic, message)
      VALUES (${String(name).slice(0, 200)}, ${String(phone).slice(0, 30)}, ${String(type || '').slice(0, 100)}, ${String(message).slice(0, 5000)})
    `;
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};
