import React from "react";

function SenderChat({ message, username, avatar, sentAt }) {
  return (
    <div className="chat_sender">
      <img src={avatar} alt="Sender" />
      <p>
        <strong>{username}</strong>
        <br />
        {message}
      </p>
      <span className="chat_timestamp">{sentAt}</span>
    </div>
  );
}

function ReceiverChat({ message, username, avatar, sentAt }) {
  return (
    <div className="chat_receiver">
      <img src={avatar} alt="Receiver" />
      <p>
        <strong>{username}</strong>
        <br />
        {message}
      </p>
      <span className="chat_timestamp">{sentAt}</span>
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
            sentAt={chat.sentAt}
          />
        ) : (
          <ReceiverChat
            key={index}
            message={chat.message}
            username={chat.user}
            avatar={chat.avatar}
            sentAt={chat.sentAt}
          />
        )
      )}
    </div>
  );
};

export default ChatList;
