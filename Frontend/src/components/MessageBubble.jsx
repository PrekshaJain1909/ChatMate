// frontend/src/components/MessageBubble.jsx
import React from "react";

const MessageBubble = ({ message, isOwnMessage }) => {
  return (
    <div
      className={`flex my-2 ${
        isOwnMessage ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] p-3 rounded-xl ${
          isOwnMessage
            ? "bg-blue-500 text-white rounded-tr-none ml-auto"
            : "bg-gray-200 text-black rounded-tl-none mr-auto"
        }`}
      >
        <p className="text-base">{message.text}</p>
        <p className="text-[10px] text-gray-400 mt-1 text-right">
          {message.time}
        </p>
      </div>
    </div>
  );
};

export default MessageBubble;
