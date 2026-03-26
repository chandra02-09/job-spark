const router = require('express').Router();
const Company = require('../models/Company');
const auth = require('../middleware/auth');

// ── GET /api/companies ───────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const companies = await Company.find().sort({ name: 1 });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/companies/:id ───────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/companies (admin only) ────────────────────────
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.type !== 'admin')
      return res.status(403).json({ message: 'Admin only' });
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/companies/:id (admin only) ─────────────────────
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.type !== 'admin')
      return res.status(403).json({ message: 'Admin only' });
    const company = await Company.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!company) return res.status(404).json({ message: 'Company not found' });
    res.json(company);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
