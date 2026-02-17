const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { connectDb } = require('./config/db');
const { port, clientUrl } = require('./config/env');
const { initSocket } = require('./socket');

async function start() {
  await connectDb();
  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: clientUrl } });
  initSocket(io);
  server.listen(port, () => console.log(`API listening on ${port}`));
}

start();
