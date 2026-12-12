import { useState } from "react";

const API = "http://localhost:5000/api/auth/";

function Auth({ onLogin, onBack, startMode }) {
  const resetToken = new URLSearchParams(window.location.search).get("reset");

  const [mode, setMode] = useState(resetToken ? "reset" : startMode || "login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(false);

  const switchMode = (m) => {
    setMode(m);
    setError("");
    setInfo("");
  };

  const handleSubmit = async () => {
    setError("");
    setInfo("");

    if (mode === "signup" && !name.trim()) return setError("Please enter your name");
    if (mode !== "reset" && !email.trim()) return setError("Please enter your email");
    if (mode !== "forgot" && !password) return setError("Please enter your password");

    setLoading(true);
    try {
      let endpoint = mode;
      let body = { name, email, password };

      if (mode === "forgot") endpoint = "forgot-password";
      if (mode === "reset") {
        endpoint = "reset-password";
        body = { token: resetToken, password };
      }

      const res = await fetch(API + endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (data.token) {
        onLogin(data);
      } else if (data.message) {
        setInfo(data.message);
        if (mode === "reset") {
          window.history.replaceState({}, "", "/");
          setPassword("");
          setMode("login");
        }
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch (err) {
      setError("Cannot connect to the server");
    }
    setLoading(false);
  };

  const titles = {
    login: "Welcome back",
    signup: "Create your account",
    forgot: "Forgot password",
    reset: "Set a new password",
  };
  const buttons = {
    login: "Login",
    signup: "Sign up",
    forgot: "Send reset link",
    reset: "Reset password",
  };

  return (
    <div className="auth-box">
      {onBack && (
        <p className="auth-switch" style={{ textAlign: "left" }}>
          <span onClick={onBack}>← Back</span>
        </p>
      )}

      <h2>{titles[mode]}</h2>

      {mode === "signup" && (
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      )}

      {mode !== "reset" && (
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      )}

      {mode !== "forgot" && (
        <input
          type="password"
          placeholder={mode === "reset" ? "New password (min 6 characters)" : "Password (min 6 characters)"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
      )}

      {error && <p className="auth-error">{error}</p>}
      {info && <p className="auth-info">{info}</p>}
      {mode === "forgot" && info && (
        <p className="auth-hint">
          Practice mode: the reset link is printed in the server terminal. Copy it and open it in your browser.
        </p>
      )}

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Please wait..." : buttons[mode]}
      </button>

      {mode === "login" && (
        <p className="auth-switch">
          <span onClick={() => switchMode("forgot")}>Forgot password?</span>
        </p>
      )}

      {mode === "login" && (
        <p className="auth-switch">
          Don't have an account?{" "}
          <span onClick={() => switchMode("signup")}>Sign up</span>
        </p>
      )}
      {mode === "signup" && (
        <p className="auth-switch">
          Already have an account?{" "}
          <span onClick={() => switchMode("login")}>Login</span>
        </p>
      )}
      {(mode === "forgot" || mode === "reset") && (
        <p className="auth-switch">
          <span onClick={() => switchMode("login")}>Back to login</span>
        </p>
      )}
    </div>
  );
}

export default Auth;