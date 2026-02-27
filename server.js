import express from 'express';
const app = express();

import http from 'http';
const server = http.createServer(app);

import { Server } from 'socket.io';
const io = new Server(server);

io.on('connection', (socket) => {
  console.log(`SOCKET IO CONNECTED`);

  socket.on('new message sent', (newMessage) => {
    console.log(`NEW MESSAGE INCOMING:`, newMessage);

    io.emit('new message to relay', newMessage);
  });
});

import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = dirname(fileURLToPath(import.meta.url));

app.get('/', (req, res) => {
  console.log(__dirname);
  res.sendFile(__dirname + '/index.html');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Listening on PORT ${PORT}`);
});