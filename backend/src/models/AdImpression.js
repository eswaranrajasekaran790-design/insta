const mongoose = require('mongoose');

const adImpressionSchema = new mongoose.Schema({
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdCampaign', index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  placement: String,
  cost: Number,
  metadata: Object
}, { timestamps: true });
adImpressionSchema.index({ campaignId: 1, createdAt: -1 });
module.exports = mongoose.model('AdImpression', adImpressionSchema);
