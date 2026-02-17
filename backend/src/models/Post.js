const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  media: [{ url: String, type: { type: String, enum: ['image', 'video'] } }],
  caption: String,
  hashtags: [String],
  mentions: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  location: String,
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  isArchived: { type: Boolean, default: false },
  isSponsored: { type: Boolean, default: false },
  adCampaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdCampaign' }
}, { timestamps: true });
postSchema.index({ authorId: 1, createdAt: -1 });
module.exports = mongoose.model('Post', postSchema);
