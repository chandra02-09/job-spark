const router = require('express').Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// ── POST /api/applications  (seeker applies) ─────────────────
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.type !== 'seeker')
      return res.status(403).json({ message: 'Only job seekers can apply' });

    const { jobId, coverLetter } = req.body;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (existing)
      return res.status(409).json({ message: 'You already applied for this job' });

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      company: job.companyId,
      coverLetter
    });

    // increment applicants count on the job
    await Job.findByIdAndUpdate(jobId, { $inc: { applicants: 1 } });

    await application.populate(['job', 'applicant']);
    res.status(201).json(application);
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ message: 'You already applied for this job' });
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/applications/mine  (seeker's own applications) ──
router.get('/mine', auth, async (req, res) => {
  try {
    if (req.user.type !== 'seeker')
      return res.status(403).json({ message: 'Seekers only' });

    const applications = await Application.find({ applicant: req.user._id })
      .populate('job')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/applications/job/:jobId  (company sees applicants) ─
router.get('/job/:jobId', auth, async (req, res) => {
  try {
    if (req.user.type !== 'company' && req.user.type !== 'admin')
      return res.status(403).json({ message: 'Company/admin only' });

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', '-password')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/applications/company  (all apps for company's jobs) ─
router.get('/company', auth, async (req, res) => {
  try {
    if (req.user.type !== 'company' && req.user.type !== 'admin')
      return res.status(403).json({ message: 'Company/admin only' });

    const jobs = await Job.find({ postedBy: req.user._id }).select('_id');
    const jobIds = jobs.map(j => j._id);

    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('job', 'title company')
      .populate('applicant', 'name email avatar title location skills')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── PUT /api/applications/:id/status  (company updates status) ─
router.put('/:id/status', auth, async (req, res) => {
  try {
    if (req.user.type !== 'company' && req.user.type !== 'admin')
      return res.status(403).json({ message: 'Company/admin only' });

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, notes: req.body.notes },
      { new: true }
    ).populate(['job', 'applicant']);

    if (!application) return res.status(404).json({ message: 'Application not found' });
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── GET /api/applications/all  (admin) ───────────────────────
router.get('/all', auth, async (req, res) => {
  try {
    if (req.user.type !== 'admin')
      return res.status(403).json({ message: 'Admin only' });

    const applications = await Application.find()
      .populate('job', 'title company')
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
