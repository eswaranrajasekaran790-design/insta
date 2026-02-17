const Stripe = require('stripe');
const { stripeKey } = require('../config/env');
const Transaction = require('../models/Transaction');

const stripe = Stripe(stripeKey);

exports.createPaymentIntent = async (req, res) => {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: req.body.amount,
    currency: 'usd',
    automatic_payment_methods: { enabled: true }
  });

  await Transaction.create({
    userId: req.user.sub,
    campaignId: req.body.campaignId,
    stripePaymentIntentId: paymentIntent.id,
    amount: req.body.amount / 100,
    type: 'topup'
  });

  res.json({ clientSecret: paymentIntent.client_secret });
};
