const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, index: true },
  email: { type: String, unique: true, index: true },
  passwordHash: String,
  role: { type: String, enum: ['user', 'creator', 'advertiser', 'admin'], default: 'user' },
  profilePhoto: String,
  bio: String,
  website: String,
  isPrivate: { type: Boolean, default: false },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  following: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  blockedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  interests: [String],
  location: String,
  emailVerified: { type: Boolean, default: false },
  oauthProvider: String
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
