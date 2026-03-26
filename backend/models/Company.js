const mongoose = require('mongoose');

const CompanySchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  industry:    String,
  size:        String,
  location:    String,
  founded:     Number,
  logo:        String,
  logoGrad:    String,
  description: String,
  website:     String,
  openJobs:    { type: Number, default: 0 },
  verified:    { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Company', CompanySchema);
