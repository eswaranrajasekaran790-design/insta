const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  mediaUrl: String,
  viewers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  repliesCount: { type: Number, default: 0 },
  expiresAt: { type: Date, index: true },
  highlightId: String
}, { timestamps: true });

module.exports = mongoose.model('Story', storySchema);
