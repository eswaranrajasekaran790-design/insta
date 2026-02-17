const router = require('express').Router();
const controller = require('../controllers/adController');
const { auth, allowRoles } = require('../middleware/auth');
const { trackImpression, trackClick } = require('../middleware/adTracking');

router.post('/campaigns', auth, allowRoles('advertiser', 'admin'), controller.createCampaign);
router.get('/serve/:placement', auth, controller.getAdForPlacement);
router.get('/campaigns/:campaignId/analytics', auth, allowRoles('advertiser', 'admin'), controller.getCampaignAnalytics);
router.post('/impression', auth, trackImpression, (req, res) => res.json({ ok: true }));
router.post('/click', auth, trackClick, (req, res) => res.json({ ok: true }));

module.exports = router;
