const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  conversationId: { type: String, index: true },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  recipientIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  body: String,
  mediaUrl: String,
  readBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });
messageSchema.index({ conversationId: 1, createdAt: -1 });
module.exports = mongoose.model('Message', messageSchema);
