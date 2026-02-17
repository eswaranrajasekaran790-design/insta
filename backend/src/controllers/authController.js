const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { jwtSecret } = require('../config/env');

exports.register = async (req, res) => {
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await User.create({ ...req.body, passwordHash });
  res.status(201).json({ id: user._id, email: user.email });
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const valid = await bcrypt.compare(req.body.password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
  const token = jwt.sign({ sub: user._id, role: user.role }, jwtSecret, { expiresIn: '1h' });
  return res.json({ token });
};
