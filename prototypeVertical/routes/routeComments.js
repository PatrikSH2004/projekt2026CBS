import express from 'express';
import pg from 'pg';

const router = express.Router();
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Build a stable, deterministic key from all active filter values.
// The key is the same string regardless of parameter order.
export function buildSearchKey(filters) {
    const parts = [
        filters.surgery_name        || '',
        filters.classification      || '',
        filters.specialty           || '',
        filters.filter_hospital     || '',
        filters.filter_anesthesia_type || '',
        filters.filter_sex          || '',
        filters.filter_age_group    || '',
        filters.filter_asa_group    || '',
    ];
    return parts.join('|');
}

// GET /api/comments?search_key=...
// Returns all comments for a given search context, newest first.
router.get('/', async (req, res) => {
    const { search_key } = req.query;
    if (!search_key) {
        return res.status(400).json({ error: 'search_key is required.' });
    }

    try {
        const result = await pool.query(
            `SELECT comment_id, doctor_name, note,
                    TO_CHAR(created_at AT TIME ZONE 'UTC', 'DD Mon YYYY HH24:MI') AS created_at
             FROM comments
             WHERE search_key = $1
             ORDER BY created_at DESC`,
            [search_key]
        );
        res.json(result.rows);
    } catch (err) {
        console.error('GET /api/comments error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// POST /api/comments
// Adds a new comment for a given search context.
router.post('/', async (req, res) => {
    const { search_key, doctor_name, note } = req.body;

    if (!search_key || !doctor_name || !note) {
        return res.status(400).json({ error: 'search_key, doctor_name, and note are all required.' });
    }
    if (note.trim().length === 0) {
        return res.status(400).json({ error: 'Note cannot be empty.' });
    }
    if (doctor_name.trim().length === 0) {
        return res.status(400).json({ error: 'Doctor name cannot be empty.' });
    }

    try {
        const result = await pool.query(
            `INSERT INTO comments (search_key, doctor_name, note)
             VALUES ($1, $2, $3)
             RETURNING comment_id, doctor_name, note,
                       TO_CHAR(created_at AT TIME ZONE 'UTC', 'DD Mon YYYY HH24:MI') AS created_at`,
            [search_key, doctor_name.trim(), note.trim()]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('POST /api/comments error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

export default router;