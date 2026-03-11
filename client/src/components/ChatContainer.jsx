import React, { useState, useEffect } from "react";
import { FaUser } from "react-icons/fa6";
import ChatList from "./ChatList";
import InputText from "./InputText";
import UserLogin from "./UserLogin";
import socketIOClient from "socket.io-client";

const ChatContainer = () => {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const socketio = socketIOClient("http://localhost:3001");
  const [chats, setChats] = useState([]);

  useEffect(() => {
    socketio.on("chat", (chats) => {
      setChats(chats);
    });
  });

  const sendToSocket = (chat) => {
    socketio.emit("chat", chat);
  };

  const addMessage = (chat) => {
    const sentAt = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const newChat = {
      ...chat,
      user: localStorage.getItem("user"),
      avatar: localStorage.getItem("avatar"),
      sentAt,
    };
    setChats([...chats, newChat]);
    sendToSocket([...chats, newChat]);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("avatar");
    setUser(null);
  };

  return (
    <div className="chat_card">
      {user ? (
        <div>
          <div className="chats_header">
            <h4>Username:{user} </h4>
            <p>
              <FaUser className="chats_icon" />
            </p>
            <p className="chats_logout" onClick={logout}>
              <strong>Logout</strong>
            </p>
          </div>
          <ChatList chats={chats} />
          <InputText addMessage={addMessage} />
        </div>
      ) : (
        <UserLogin setUser={setUser} />
      )}
    </div>
  );
};

export default ChatContainer;
