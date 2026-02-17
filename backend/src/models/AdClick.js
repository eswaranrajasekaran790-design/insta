const mongoose = require('mongoose');

const adClickSchema = new mongoose.Schema({
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdCampaign', index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  destinationUrl: String,
  metadata: Object
}, { timestamps: true });
adClickSchema.index({ campaignId: 1, createdAt: -1 });
module.exports = mongoose.model('AdClick', adClickSchema);
