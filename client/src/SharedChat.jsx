import { useState, useEffect } from "react";

function SharedChat({ id }) {
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/share/" + id);
        const data = await res.json();
        if (data.messages) setMessages(data.messages);
        else setError(data.error || "Edhoo thappu nadandhuduchu");
      } catch (err) {
        setError("Server connect aagala");
      }
      setLoading(false);
    };
    load();
  }, [id]);

  return (
    <div className="shared-page">
      <div className="shared-header">
        <h2>Shared chat</h2>
        <button className="btn-solid" onClick={() => (window.location.href = "/")}>
          Start your own chat
        </button>
      </div>

      <div className="shared-messages">
        {loading && <p className="empty">Load aagudhu...</p>}
        {error && <p className="auth-error">{error}</p>}
        {messages.map((m, i) => (
          <div key={i} className={"msg " + m.role}>
            {m.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SharedChat;