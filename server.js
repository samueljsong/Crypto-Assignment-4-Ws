const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);
const {Server} = require("socket.io");
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
  console.log('a user connected');
  console.log(socket.id);

  socket.on('encryptAndSendAesKey', (data) => {
    console.log('Received AES key from client:', data);
  });

  socket.on('sendRsaPublicKey', (data) => {
    socket.broadcast.emit("receiveRsaPublicKey", data);
  })

  socket.on('sendEncryptedAesKey', (data) => {
    socket.broadcast.emit("receiveEncryptedAesKey", data);
  })

  socket.on('sendEncryptedImage', (data) => {
    socket.broadcast.emit("receiveEncryptedImage", data);
  });

});

function broadcastMessage(data) {
  io.emit("message", data);
}

server.listen(3000, () => {
  console.log('listening on *:3000');
});