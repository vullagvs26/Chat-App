import React from "react";

function SenderChat({ message, username, avatar }) {
  return (
    <div className="chat_sender">
      <img src={avatar} alt="Sender" />
      <p>
        <strong>{username}</strong> {message}
      </p>
    </div>
  );
}

function ReceiverChat({ message, username, avatar }) {
  return (
    <div className="chat_receiver">
      <img src={avatar} alt="Receiver" />
      <p>
        <strong>{username}</strong> {message}
      </p>
    </div>
  );
}

const ChatList = ({ chats }) => {
  const user = localStorage.getItem("user");

  return (
    <div className="chats_list">
      {chats.map((chat, index) =>
        chat.user === user ? (
          <SenderChat
            key={index}
            message={chat.message}
            username={chat.user}
            avatar={chat.avatar}
          />
        ) : (
          <ReceiverChat
            key={index}
            message={chat.message}
            username={chat.user}
            avatar={chat.avatar}
          />
        )
      )}
    </div>
  );
};

export default ChatList;
