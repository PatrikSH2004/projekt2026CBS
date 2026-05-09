const express = require('express');
const router = express.Router();

// Clinical login
router.get('/login', (req, res) => {
  res.render('clinical_login');
});

// Clinical dashboard
router.get('/dashboard', (req, res) => {
  res.render('clinical_dashboard');
});

// Clinical search
router.get('/search', (req, res) => {
  res.render('clinical_search');
});

// Clinical guidelines
router.get('/guidelines', (req, res) => {
  res.render('guideline_list');
});

module.exports = router;
