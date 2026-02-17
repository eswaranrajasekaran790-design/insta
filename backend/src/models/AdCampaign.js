const mongoose = require('mongoose');

const adCampaignSchema = new mongoose.Schema({
  advertiserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  name: String,
  objective: { type: String, enum: ['awareness', 'traffic', 'conversion'] },
  placement: { type: String, enum: ['feed', 'story', 'reel'] },
  creativeUrl: String,
  targeting: {
    ageMin: Number,
    ageMax: Number,
    genders: [String],
    locations: [String],
    interests: [String]
  },
  budgetTotal: Number,
  budgetSpent: { type: Number, default: 0 },
  cpm: Number,
  startAt: Date,
  endAt: Date,
  status: { type: String, enum: ['draft', 'review', 'active', 'paused', 'rejected', 'completed'], default: 'draft' }
}, { timestamps: true });
adCampaignSchema.index({ status: 1, startAt: 1, endAt: 1 });
module.exports = mongoose.model('AdCampaign', adCampaignSchema);
