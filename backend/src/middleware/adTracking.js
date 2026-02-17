const AdImpression = require('../models/AdImpression');
const AdClick = require('../models/AdClick');
const { updateBudgetFromImpression } = require('../services/adService');

async function trackImpression(req, res, next) {
  const { campaignId, placement } = req.body;
  if (!campaignId) return next();
  const impression = await AdImpression.create({ campaignId, userId: req.user?.sub, placement, cost: 0 });
  await updateBudgetFromImpression(impression.campaignId);
  return next();
}

async function trackClick(req, res, next) {
  const { campaignId, destinationUrl } = req.body;
  if (campaignId) await AdClick.create({ campaignId, userId: req.user?.sub, destinationUrl });
  return next();
}

module.exports = { trackImpression, trackClick };
