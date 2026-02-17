const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'AdCampaign' },
  stripePaymentIntentId: String,
  type: { type: String, enum: ['ad_spend', 'creator_payout', 'topup'] },
  amount: Number,
  currency: { type: String, default: 'USD' },
  status: { type: String, enum: ['pending', 'succeeded', 'failed'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
