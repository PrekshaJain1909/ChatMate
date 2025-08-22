import React, { useState, useEffect, useContext } from "react";
import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import UserListItem from "../components/UserListItem";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

const SOCKET_ENDPOINT = "http://localhost:5000";

export default function HomeScreen() {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();

    const socket = io(SOCKET_ENDPOINT);

    socket.emit("join", { userId: user._id });

    const handlePresenceUpdate = ({ userId, status }) => {
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, status } : u))
      );
    };

    socket.on("presence_update", handlePresenceUpdate);

    return () => {
      socket.off("presence_update", handlePresenceUpdate);
      socket.disconnect();
    };
  }, [user]);

  const fetchUsers = async () => {
    try {
      const res = await API.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (chatUser) => {
    navigate(`/chat/${chatUser._id}`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Welcome, {user?.username}</h2>
      <div className="space-y-2">
        {users
          .filter((u) => u._id !== user._id)
          .map((item) => (
            <UserListItem
              key={item._id}
              user={item}
              handleFunction={() => handleUserClick(item)}
            />
          ))}
      </div>
    </div>
  );
}
