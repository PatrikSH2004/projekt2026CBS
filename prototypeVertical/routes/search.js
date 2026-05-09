import express from 'express';
import { getSurgeryData } from '../backend/queries.js';

const router = express.Router();

// POST /api/search
// Accepts a filters object from the frontend and returns
// the matching surgery_groups row joined with all detail tables.
router.post('/', async (req, res) => {
    const {
        surgery_name,
        classification,
        specialty,
        filter_hospital,
        filter_anesthesia_type,
        filter_sex,
        filter_age_group,
        filter_asa_group,
    } = req.body;

    // Require at least one primary search term.
    if (!surgery_name && !classification) {
        return res.status(400).json({ error: 'surgery_name or classification is required.' });
    }

    try {
        const filters = {
            surgery_name,
            classification,
            specialty,
            filter_hospital,
            filter_anesthesia_type,
            filter_sex,
            filter_age_group,
            filter_asa_group,
        };

        const results = await getSurgeryData(filters);

        if (!results || results.length === 0) {
            return res.status(404).json({ error: 'No results found for the given filters.' });
        }

        // Return the first matching group.
        // If you want to support multiple results, return the full array instead.
        res.json(results[0]);

    } catch (err) {
        console.error('Search route error:', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

export default router;