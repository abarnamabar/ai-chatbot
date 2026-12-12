import { useState, useEffect, useRef } from "react";

const API = "http://localhost:5000/api";

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

function Chat({ user, onLogout, onLoginClick, onHome }) {
  const isGuest = !user;

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(!isGuest);
  const [shareLink, setShareLink] = useState("");
  const [shareError, setShareError] = useState("");
  const [copied, setCopied] = useState(false);

  const [listening, setListening] = useState(false);
  const [voiceLang, setVoiceLang] = useState("en-IN");
  const [voiceError, setVoiceError] = useState("");

  const bottomRef = useRef(null);
  const recognitionRef = useRef(null);

  const authHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: "Bearer " + localStorage.getItem("token"),
  });

  // Logged-in user-ku history load
  useEffect(() => {
    if (isGuest) return;
    const loadHistory = async () => {
      try {
        const res = await fetch(API + "/chat/history", { headers: authHeaders() });
        if (res.status === 401) return onLogout();
        const data = await res.json();
        setMessages(data.messages || []);
      } catch (err) {
        setMessages([{ role: "bot", text: "Server connect aagala", error: true }]);
      }
      setInitialLoading(false);
    };
    loadHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Page vittu pona mic stop aaga
  useEffect(() => {
    return () => recognitionRef.current?.abort();
  }, []);

  const toggleMic = () => {
    if (!SpeechRecognition) {
      setVoiceError("Indha browser-la mic support illa. Chrome illa Edge use pannunga.");
      return;
    }
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    setVoiceError("");
    const rec = new SpeechRecognition();
    rec.lang = voiceLang;
    rec.interimResults = false;
    rec.continuous = false;

    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      setInput((prev) => (prev ? prev + " " : "") + spoken);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed") {
        setVoiceError("Mic permission kudunga (address bar-la irukkura lock icon click pannunga).");
      } else if (e.error !== "aborted" && e.error !== "no-speech") {
        setVoiceError("Mic error: " + e.error);
      }
    };
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
    rec.start();
    setListening(true);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const text = input;
    const history = [...messages, { role: "user", text }];
    setMessages(history);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(API + (isGuest ? "/chat/guest" : "/chat"), {
        method: "POST",
        headers: isGuest ? { "Content-Type": "application/json" } : authHeaders(),
        body: JSON.stringify(
          isGuest
            ? { messages: history.filter((m) => !m.error).slice(-20) }
            : { message: text }
        ),
      });
      if (res.status === 401 && !isGuest) return onLogout();
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        data.reply
          ? { role: "bot", text: data.reply }
          : { role: "bot", text: "Error: " + data.error, error: true },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Server connect aagala", error: true },
      ]);
    }
    setLoading(false);
  };

  const clearChat = async () => {
    if (!isGuest) {
      try {
        await fetch(API + "/chat/history", { method: "DELETE", headers: authHeaders() });
      } catch (err) {
        // ignore
      }
    }
    setMessages([]);
    setShareLink("");
  };

  const shareChat = async () => {
    setShareError("");
    setCopied(false);
    try {
      const res = await fetch(API + "/share", { method: "POST", headers: authHeaders() });
      if (res.status === 401) return onLogout();
      const data = await res.json();
      if (data.shareId) {
        setShareLink(window.location.origin + "/?share=" + data.shareId);
      } else {
        setShareError(data.error || "Share panna mudiyala");
      }
    } catch (err) {
      setShareError("Server connect aagala");
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopied(true);
    } catch (err) {
      setShareError("Copy aagala, link-a manual-aa copy pannunga");
    }
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <h3 className="logo">
          <span className="logo-icon">✱</span> AI Chatbot
        </h3>

        <div className="sidebar-bottom">
          {isGuest ? (
            <>
              <p className="user-name">👤 Guest mode</p>
              <button className="login-btn" onClick={onLoginClick}>
                Login / Sign up
              </button>
              <button className="logout-btn" onClick={onHome}>
                ← Home
              </button>
            </>
          ) : (
            <>
              <p className="user-name">👤 {user.name}</p>
              <p className="user-email">{user.email}</p>
              <button className="logout-btn" onClick={onLogout}>
                Logout
              </button>
            </>
          )}
        </div>
      </aside>

      <main className="chat-main">
        <div className="chat-header">
          <h2>Chat</h2>
          <div className="header-btns">
            {!isGuest && messages.length > 0 && (
              <button className="clear-btn" onClick={shareChat}>
                Share chat
              </button>
            )}
            <button className="clear-btn" onClick={clearChat}>
              Clear chat
            </button>
          </div>
        </div>

        {shareLink && (
          <div className="share-box">
            <input value={shareLink} readOnly onFocus={(e) => e.target.select()} />
            <button onClick={copyLink}>{copied ? "Copied ✓" : "Copy"}</button>
            <button className="share-close" onClick={() => setShareLink("")}>
              ✕
            </button>
            <p>Anyone with this link can read this chat (valid for 30 days).</p>
          </div>
        )}
        {shareError && <p className="auth-error share-error">{shareError}</p>}

        <div className="messages">
          {initialLoading && <p className="empty">Loading chat...</p>}

          {!initialLoading && messages.length === 0 && (
            <div className="welcome">
              <div className="welcome-icon">✱</div>
              <h2>Welcome{user ? ", " + user.name : ""}</h2>
              <p>How can I help you today?</p>
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={"msg " + m.role}>
              {m.text}
            </div>
          ))}
          {loading && <div className="msg bot">Thinking...</div>}
          <div ref={bottomRef} />
        </div>

        {voiceError && <p className="auth-error voice-error">{voiceError}</p>}

        <div className="input-row">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder={listening ? "Listening..." : "Type or speak your message..."}
          />

          <button
            className="lang-btn"
            title="Voice language"
            disabled={listening}
            onClick={() => setVoiceLang(voiceLang === "en-IN" ? "ta-IN" : "en-IN")}
          >
            {voiceLang === "en-IN" ? "EN" : "தமிழ்"}
          </button>

          <button
            className={"mic-btn" + (listening ? " listening" : "")}
            title={listening ? "Stop" : "Speak"}
            onClick={toggleMic}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="9" y="2" width="6" height="12" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0" />
              <line x1="12" y1="18" x2="12" y2="22" />
            </svg>
          </button>

          <button onClick={sendMessage}>Send</button>
        </div>
      </main>
    </div>
  );
}

export default Chat;