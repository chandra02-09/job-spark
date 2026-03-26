const router = require('express').Router();
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// ── GET /api/jobs  (list + search/filter) ────────────────────
router.get('/', async (req, res) => {
  try {
    const { keyword, location, category, type, remote, page = 1, limit = 12 } = req.query;
    const query = { active: true };

    if (keyword) {
      const rx = new RegExp(keyword, 'i');
      query.$or = [{ title: rx }, { company: rx }, { description: rx }, { skills: rx }];
    }
    if (location) query.location = new RegExp(location, 'i');
    if (category) query.category = category;
    if (type)     query.type = type;
    if (remote === 'true') query.remote = true;

    const skip = (Number(page) - 1) * Number(limit);
    const [jobs, total] = await Promise.all([
      Job.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Job.countDocuments(query)
    ]);

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/jobs/:id ────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('companyId');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    job.views += 1;
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── POST /api/jobs  (company / admin only) ───────────────────
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.type !== 'company' && req.user.type !== 'admin')
      return res.status(403).json({ message: 'Only companies can post jobs' });

    const job = await Job.create({ ...req.body, postedBy: req.user._id });
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/jobs/:id ────────────────────────────────────────
router.put('/:id', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const isOwner = String(job.postedBy) === String(req.user._id);
    if (!isOwner && req.user.type !== 'admin')
      return res.status(403).json({ message: 'Not authorised' });

    Object.assign(job, req.body);
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── DELETE /api/jobs/:id ─────────────────────────────────────
router.delete('/:id', auth, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const isOwner = String(job.postedBy) === String(req.user._id);
    if (!isOwner && req.user.type !== 'admin')
      return res.status(403).json({ message: 'Not authorised' });

    await job.deleteOne();
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
