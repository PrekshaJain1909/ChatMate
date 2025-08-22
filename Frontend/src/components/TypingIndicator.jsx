// frontend/src/components/TypingIndicator.jsx
import React from "react";
import "./TypingIndicator.css"; // we'll define animation here

export default function TypingIndicator({ isTyping }) {
  if (!isTyping) return null;

  return (
    <div className="flex items-start ml-3 my-2">
      <div className="bg-gray-200 rounded-2xl py-2 px-4 flex space-x-1">
        <span className="dot">•</span>
        <span className="dot">•</span>
        <span className="dot">•</span>
      </div>
    </div>
  );
}
