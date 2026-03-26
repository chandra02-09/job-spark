const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['seeker', 'company', 'admin'],
    required: true
  },
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  avatar:   { type: String },

  // Seeker fields
  title:      String,
  location:   String,
  bio:        String,
  skills:     [String],
  education:  String,
  savedJobs:  [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }],

  // Company fields
  companyId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  industry:   String,
  website:    String,

}, { timestamps: true });

// Hash password before save
UserSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
UserSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};

// Never send password in JSON responses
UserSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', UserSchema);
