import { useState } from "react";
import "./App.css";
import Landing from "./Landing";
import Auth from "./Auth";
import Chat from "./Chat";
import SharedChat from "./SharedChat";

const params = new URLSearchParams(window.location.search);
const shareId = params.get("share");
const hasReset = params.get("reset");

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [view, setView] = useState(() => {
    if (shareId) return "shared";
    if (hasReset) return "auth";
    return localStorage.getItem("user") ? "chat" : "landing";
  });

  const [authMode, setAuthMode] = useState("login");

  const openAuth = (mode) => {
    setAuthMode(mode);
    setView("auth");
  };

  const handleLogin = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
    setView("chat");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setView("landing");
  };

  if (view === "shared") return <SharedChat id={shareId} />;

  if (view === "auth") {
    return (
      <Auth
        onLogin={handleLogin}
        onBack={() => setView("landing")}
        startMode={authMode}
      />
    );
  }

  if (view === "chat") {
    return (
      <Chat
        key={user ? user.id : "guest"}
        user={user}
        onLogout={handleLogout}
        onLoginClick={() => openAuth("login")}
        onHome={() => setView("landing")}
      />
    );
  }

  return (
    <Landing
      onStart={() => setView("chat")}
      onLogin={() => openAuth("login")}
      onSignup={() => openAuth("signup")}
    />
  );
}

export default App;