const express = require('express');
const router = express.Router();

// Guideline create/edit/upload (UI only)
router.get('/edit', (req, res) => {
  res.render('guideline_edit');
});

// Guideline comments (UI only)
router.get('/comments', (req, res) => {
  res.render('guideline_comments');
});

module.exports = router;
