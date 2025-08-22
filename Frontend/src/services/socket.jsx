// src/services/socket.js
import { io } from "socket.io-client";

let socket;

export const initSocket = () => {
  if (!socket) {
    socket = io("http://localhost:5000", {
      withCredentials: true,
      transports: ["websocket"], // force websocket
    });
  }
  return socket;
};

export const getSocket = () => socket;
