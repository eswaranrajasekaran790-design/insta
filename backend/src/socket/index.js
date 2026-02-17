function initSocket(io) {
  io.on('connection', socket => {
    socket.on('join:conversation', room => socket.join(room));
    socket.on('typing', payload => socket.to(payload.room).emit('typing', payload));
    socket.on('message', payload => io.to(payload.room).emit('message', payload));
    socket.on('read', payload => io.to(payload.room).emit('read', payload));
  });
}

module.exports = { initSocket };
