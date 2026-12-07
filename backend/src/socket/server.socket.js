
import { Server } from "socket.io";

let io;

export function initSocket(httpServer) {
  io = new Server(httpServer, {
    cors: {
      origin: [
        "http://localhost:5173",
        "https://rag-pipe-1-yxen.onrender.com"
      ],
      methods: ["GET", "POST"],
      credentials: true
    }
  });

  console.log("Socket.io server is running");

  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("disconnect", (reason) => {
      console.log("Disconnected:", socket.id, reason);
    });
  });
}

export function getid() {
  if (!io) {
    throw new Error("Socket.io is not initialized");
  }

  return io;
}
