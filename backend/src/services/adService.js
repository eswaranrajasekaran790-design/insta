const AdCampaign = require('../models/AdCampaign');
const AdImpression = require('../models/AdImpression');
const AdClick = require('../models/AdClick');

async function getEligibleAd({ placement, user }) {
  const now = new Date();
  const campaigns = await AdCampaign.find({
    placement,
    status: 'active',
    startAt: { $lte: now },
    endAt: { $gte: now },
    budgetSpent: { $lt: 100000000 }
  }).limit(100);

  return campaigns.find(c => {
    const t = c.targeting || {};
    const inLocation = !t.locations?.length || t.locations.includes(user.location);
    const interestHit = !t.interests?.length || t.interests.some(i => user.interests?.includes(i));
    return inLocation && interestHit;
  }) || null;
}

async function updateBudgetFromImpression(campaignId) {
  const campaign = await AdCampaign.findById(campaignId);
  if (!campaign) return;
  const inc = (campaign.cpm || 0) / 1000;
  campaign.budgetSpent += inc;
  if (campaign.budgetSpent >= campaign.budgetTotal) campaign.status = 'completed';
  await campaign.save();
}

async function campaignAnalytics(campaignId) {
  const [impressions, clicks] = await Promise.all([
    AdImpression.countDocuments({ campaignId }),
    AdClick.countDocuments({ campaignId })
  ]);
  const ctr = impressions ? (clicks / impressions) * 100 : 0;
  return { impressions, clicks, ctr };
}

module.exports = { getEligibleAd, updateBudgetFromImpression, campaignAnalytics };
