const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  job:       { type: mongoose.Schema.Types.ObjectId, ref: 'Job',  required: true },
  applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company:   { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },

  status: {
    type: String,
    enum: ['pending', 'reviewed', 'interview', 'offered', 'rejected'],
    default: 'pending'
  },

  coverLetter: String,
  resumeUrl:   String,
  notes:       String,   // internal company notes

}, { timestamps: true });

// One application per (job, applicant) pair
ApplicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', ApplicationSchema);
