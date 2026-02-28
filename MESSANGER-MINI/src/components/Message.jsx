import React from "react";

export default function Message({ message, currentUser }) {
  const isOwn = message.username === currentUser;
  return (
    <div style={{ textAlign: isOwn ? "right" : "left", margin: "10px" }}>
      <div
        style={{
          display: "inline-block",
          backgroundColor: isOwn ? "#4caf50" : "#eee",
          color: isOwn ? "white" : "black",
          padding: "8px 12px",
          borderRadius: "15px",
          maxWidth: "70%",
        }}
      >
        <strong>{message.username}</strong>
        <br />
        {message.text}
      </div>
    </div>
  );
}