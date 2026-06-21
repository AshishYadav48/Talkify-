import { Server } from "socket.io";
import http from "http";
import express from "express";
console.log("SOCKET FILE LOADED");

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [ "http://localhost:5173","https://talkify-app-j095.onrender.com"], // ❌ removed trailing /
    methods: ["GET", "POST"],
  },
});

// Store userId -> socketId
const userSocketmap = {}; 

export const getReciverSocketId = (receiverId) => {
  return userSocketmap[receiverId];
};
console.log("IO INSTANCE CREATED");
io.on("connection", (socket) => {
 console.log("================================");
  console.log("NEW SOCKET CONNECTED");
  console.log("Socket ID:", socket.id);
  console.log("User ID:", socket.handshake.query.userId);
  console.log("================================");
    const userId = socket.handshake.query.userId;
   console.log("USER ID:", userId);

  // ✅ FIX: proper undefined check
  if (userId && userId !== "undefined") {
    userSocketmap[userId] = socket.id;
    console.log(
    "USER CONNECTED:",
    userId,
    socket.id
  );
  }

  // Send online users to all
  io.emit("getOnlineUsers", Object.keys(userSocketmap));
 socket.on("call-user", (data) => {

  console.log("=================================");
  console.log("CALL BUTTON CLICKED");
  console.log(data);
  console.log("=================================");

  const receiverSocketId =
    getReciverSocketId(data.receiverId);

  console.log(
    "Receiver Socket ID:",
    receiverSocketId
  );

  if (receiverSocketId) {

    io.to(receiverSocketId).emit(
      "incoming-call",
      {
        callerId: data.callerId,
        callerName: data.callerName,
      }
    );

    console.log("CALL SENT");

  } else {

    console.log("USER OFFLINE");

  }

});

  socket.on("disconnect", () => {
    delete userSocketmap[userId];

    io.emit("getOnlineUsers", Object.keys(userSocketmap));
  });
});

export { app, io, server };