const AdCampaign = require('../models/AdCampaign');
const { campaignAnalytics, getEligibleAd } = require('../services/adService');

exports.createCampaign = async (req, res) => {
  const campaign = await AdCampaign.create({ ...req.body, advertiserId: req.user.sub, status: 'review' });
  res.status(201).json(campaign);
};

exports.getAdForPlacement = async (req, res) => {
  const ad = await getEligibleAd({ placement: req.params.placement, user: req.userProfile || {} });
  res.json({ ad });
};

exports.getCampaignAnalytics = async (req, res) => {
  const analytics = await campaignAnalytics(req.params.campaignId);
  res.json(analytics);
};
