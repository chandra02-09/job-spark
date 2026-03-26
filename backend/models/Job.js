const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  company:     { type: String, required: true },
  companyId:   { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  postedBy:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

  location:    { type: String, required: true },
  type:        { type: String, enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'], default: 'Full-time' },
  category:    { type: String, required: true },
  salary:      String,
  salaryMin:   Number,
  salaryMax:   Number,
  remote:      { type: Boolean, default: false },

  description:      { type: String, required: true },
  responsibilities: [String],
  skills:           [String],
  experience:       String,
  education:        String,
  benefits:         [String],

  logo:        String,
  logoGrad:    String,
  applicants:  { type: Number, default: 0 },
  views:       { type: Number, default: 0 },
  verified:    { type: Boolean, default: false },
  active:      { type: Boolean, default: true },

}, { timestamps: true });

// Virtual "posted ago" field
JobSchema.virtual('posted').get(function () {
  const diff = Date.now() - this.createdAt;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 14) return '1 week ago';
  return `${Math.floor(days / 7)} weeks ago`;
});

JobSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Job', JobSchema);
