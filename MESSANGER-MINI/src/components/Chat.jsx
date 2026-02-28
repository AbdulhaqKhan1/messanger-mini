import React, { useEffect, useState } from "react";
import Pusher from "pusher-js";
import Message from "./Message.jsx";

export default function Chat({ username }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // Initialize Pusher
  useEffect(() => {
    const pusher = new Pusher("26c294822bc6c7899a61", {
      cluster: "mt1",
    });

    const channel = pusher.subscribe("chat-channel");
    channel.bind("new-message", function (data) {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() === "") return;

    // For client-only demo, add message locally
    const newMsg = { username, text: input };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
  };

  return (
    <div style={{ width: "500px", margin: "0 auto", marginTop: "50px" }}>
      <h2>React Pusher Chat</h2>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          height: "400px",
          overflowY: "scroll",
          marginBottom: "10px",
          borderRadius: "10px",
        }}
      >
        {messages.map((msg, i) => (
          <Message key={i} message={msg} currentUser={username} />
        ))}
      </div>
      <div style={{ display: "flex" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "5px" }}
          placeholder="Type a message"
        />
        <button
          onClick={sendMessage}
          style={{ padding: "10px", marginLeft: "5px", borderRadius: "5px" }}
        >
          Send
        </button>
      </div>
    </div>
  );
}