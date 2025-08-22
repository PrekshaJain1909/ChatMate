import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

const ENDPOINT = "http://localhost:5000"; // backend server
let socket;

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    socket = io(ENDPOINT);

    socket.emit("joinChat", { room: "globalRoom" });

    socket.on("message", (msg) => setMessages((prev) => [...prev, msg]));
    socket.on("typing", () => setIsTyping(true));
    socket.on("stopTyping", () => setIsTyping(false));

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msgData = {
      sender: "You",
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    socket.emit("sendMessage", msgData);
    setMessages((prev) => [...prev, msgData]);
    setNewMessage("");
    socket.emit("stopTyping");
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);

    socket.emit("typing");

    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping");
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-white">
      {/* Header */}
      <div className="p-4 bg-blue-600 text-white font-bold text-xl shadow-md flex items-center justify-center">
        ChatMate Room
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`max-w-[70%] px-4 py-2 rounded-2xl shadow ${
              msg.sender === "You"
                ? "bg-blue-500 text-white ml-auto rounded-br-none"
                : "bg-gray-200 text-gray-800 mr-auto rounded-bl-none"
            }`}
          >
            <div className="text-xs font-semibold opacity-80">{msg.sender}</div>
            <div className="mt-1">{msg.text}</div>
            <div className="text-xs text-gray-500 text-right mt-1">{msg.time}</div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-1 ml-2">
            {[0, 150, 300].map((delay, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
            <span className="text-gray-500 text-sm italic">Typing...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={sendMessage}
        className="flex p-4 bg-white shadow-inner rounded-t-3xl border-t border-gray-200"
      >
        <input
          type="text"
          value={newMessage}
          onChange={handleTyping}
          placeholder="Type a message..."
          className="flex-1 border border-gray-300 rounded-3xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
        <button
          type="submit"
          className="ml-3 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-md transition"
        >
          Send
        </button>
      </form>
    </div>
  );
}
