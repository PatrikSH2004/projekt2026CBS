const express = require('express');
const router = express.Router();

// Patient login
router.get('/login', (req, res) => {
  res.render('patient_login');
});

// Patient dashboard
router.get('/dashboard', (req, res) => {
  res.render('patient_dashboard');
});

// Patient search
router.get('/search', (req, res) => {
  res.render('patient_search');
});

module.exports = router;
