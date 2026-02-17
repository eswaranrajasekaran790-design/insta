const mongoose = require('mongoose');

const reelSchema = new mongoose.Schema({
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  videoUrl: String,
  caption: String,
  hashtags: [String],
  audioTrack: String,
  viewsCount: { type: Number, default: 0 },
  engagementScore: { type: Number, default: 0 }
}, { timestamps: true });
reelSchema.index({ engagementScore: -1, createdAt: -1 });
module.exports = mongoose.model('Reel', reelSchema);
