const router = require('express').Router();
const controller = require('../controllers/paymentController');
const { auth, allowRoles } = require('../middleware/auth');

router.post('/intent', auth, allowRoles('advertiser', 'admin'), controller.createPaymentIntent);

module.exports = router;
