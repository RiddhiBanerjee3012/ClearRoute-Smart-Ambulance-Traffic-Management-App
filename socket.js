const { Server } = require("socket.io");

function init(server) {
  const io = new Server(server, { cors: { origin: "*" } });

  io.on("connection", socket => {
    console.log("User connected");

    socket.on("sendAlert", msg => {
      io.emit("receiveAlert", msg);
    });
  });
}

module.exports = init;
