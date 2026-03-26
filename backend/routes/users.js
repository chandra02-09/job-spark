const router = require('express').Router();
const User = require('../models/User');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// ── GET /api/users/me ────────────────────────────────────────
router.get('/me', auth, async (req, res) => {
  res.json(req.user);
});

// ── PUT /api/users/me ────────────────────────────────────────
router.put('/me', auth, async (req, res) => {
  try {
    const allowedFields = ['name', 'title', 'location', 'bio', 'skills', 'education', 'website', 'industry', 'avatar'];
    const updates = {};
    allowedFields.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/users/saved/:jobId  (toggle save job) ──────────
router.post('/saved/:jobId', auth, async (req, res) => {
  try {
    if (req.user.type !== 'seeker')
      return res.status(403).json({ message: 'Seekers only' });

    const user = await User.findById(req.user._id);
    const jobId = req.params.jobId;
    const idx = user.savedJobs.findIndex(id => String(id) === jobId);

    let action;
    if (idx === -1) {
      user.savedJobs.push(jobId);
      action = 'saved';
    } else {
      user.savedJobs.splice(idx, 1);
      action = 'unsaved';
    }
    await user.save();
    res.json({ action, savedJobs: user.savedJobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/users/saved  (seeker's saved jobs) ──────────────
router.get('/saved', auth, async (req, res) => {
  try {
    if (req.user.type !== 'seeker')
      return res.status(403).json({ message: 'Seekers only' });

    const user = await User.findById(req.user._id).populate('savedJobs');
    res.json(user.savedJobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/users  (admin: list all users) ──────────────────
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.type !== 'admin')
      return res.status(403).json({ message: 'Admin only' });

    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/users/:id  (admin) ───────────────────────────
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.type !== 'admin')
      return res.status(403).json({ message: 'Admin only' });

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
