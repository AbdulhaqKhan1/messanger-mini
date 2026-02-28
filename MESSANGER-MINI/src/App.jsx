import React, { useState } from "react";
import Chat from "./components/Chat.jsx";

export default function App() {
  const [username, setUsername] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = () => {
    if (username.trim() !== "") setLoggedIn(true);
  };

  if (!loggedIn) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>Enter your username</h2>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px" }}
          placeholder="Username"
        />
        <button
          onClick={handleLogin}
          style={{ padding: "10px", marginLeft: "10px", borderRadius: "5px" }}
        >
          Join Chat
        </button>
      </div>
    );
  }

  return <Chat username={username} />;
}