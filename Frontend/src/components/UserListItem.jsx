import React from "react";
import { Avatar } from "@mui/material";

export default function UserListItem({ user, handleFunction }) {
  return (
    <div
      onClick={handleFunction}
      className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-200 rounded-lg transition duration-200"
    >
      <Avatar
        src={user.pic}
        alt={user.name}
        className="w-10 h-10"
      />
      <div>
        <h2 className="font-semibold text-gray-800">{user.name}</h2>
        <p className="text-sm text-gray-600">{user.email}</p>
      </div>
    </div>
  );
}
