import { useState, useEffect, useRef } from "react";

export default function App() {
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);
  const chatRef = useRef();

  async function send() {
    if (!msg.trim()) return;

    setChat((c) => [...c, { from: "me", text: msg }]);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg }),
      });

      const data = await res.json();

      setChat((c) => [...c, { from: "bot", text: data.reply }]);
    } catch {
      setChat((c) => [...c, { from: "bot", text: "Error: could not get a response." }]);
    }

    setMsg("");
  }

  // Auto-scroll
  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [chat]);

  return (
    <div style={{ maxWidth: 600, margin: "50px auto", fontFamily: "Arial" }}>
      <h2>My AI Chatbot 🤖</h2>

      <div
        ref={chatRef}
        style={{
          border: "1px solid gray",
          height: 400,
          padding: 10,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {chat.map((m, i) => (
          <div
            key={i}
            style={{
              textAlign: m.from === "me" ? "right" : "left",
              margin: "5px 0",
              background: m.from === "me" ? "#4caf50" : "#333",
              color: "white",
              padding: "8px 12px",
              borderRadius: 10,
              maxWidth: "70%",
              alignSelf: m.from === "me" ? "flex-end" : "flex-start",
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div style={{ display: "flex", marginTop: 10 }}>
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          style={{ flex: 1, padding: 8 }}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button onClick={send} style={{ padding: "8px 15px", cursor: "pointer" }}>
          Send
        </button>
      </div>
    </div>
  );
}
