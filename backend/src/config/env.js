require('dotenv').config();

module.exports = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/insta',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  stripeKey: process.env.STRIPE_SECRET_KEY || '',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000'
};
