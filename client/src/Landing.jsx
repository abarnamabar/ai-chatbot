function Landing({ onStart, onLogin, onSignup }) {
  const features = [
    ["⚡", "Instant answers", "Powered by Google Gemini. Clear, short replies in seconds."],
    ["🌐", "Tamil & English", "Chat in Tamil, English or Tanglish, whichever feels natural."],
    ["🎙️", "Voice input", "Tap the mic and speak. Your words turn into text."],
    ["💾", "Saved history", "Log in once and your chats follow you on any device."],
    ["🔗", "Share chats", "Create a read-only link and share any conversation."],
    ["🔒", "Secure accounts", "Hashed passwords and token-based login."],
  ];

  const steps = [
    ["1", "Start chatting", "No signup needed. Just type or speak."],
    ["2", "Create an account", "Save your history and unlock sharing."],
    ["3", "Share & continue", "Send a link or pick up where you left off."],
  ];

  return (
    <div className="lp">
      <nav className="lp-nav">
        <h3 className="lp-logo"><span>✱</span> AI Chatbot</h3>
        <div className="lp-nav-btns">
          <button className="btn-outline" onClick={onLogin}>Login</button>
          <button className="btn-solid" onClick={onSignup}>Sign up</button>
        </div>
      </nav>

      <header className="lp-hero">
        <span className="lp-badge">✨ Powered by Google Gemini</span>
        <h1>Ask anything.<br /><span className="grad-text">Learn faster.</span></h1>
        <p>
          Your AI study assistant that speaks Tamil and English. Try it right now,
          no account needed.
        </p>
        <div className="lp-cta">
          <button className="lp-btn primary" onClick={onStart}>Start chatting free →</button>
          <button className="lp-btn ghost" onClick={onSignup}>Create account</button>
        </div>
        <p className="lp-note">No login needed · Tamil & English · Voice input</p>

        <div className="lp-preview">
          <div className="lp-preview-bar"><span /><span /><span /></div>
          <div className="lp-preview-body">
            <div className="lp-bubble user a1">How do I start learning full stack?</div>
            <div className="lp-bubble bot a2">
              Start with HTML, CSS and JavaScript, then React, then Node and MongoDB.
              Build one small project at every step.
            </div>
            <div className="lp-bubble user a3">தமிழ்ல சொல்லு</div>
            <div className="lp-bubble bot a4">
              சரி! முதல்ல HTML, CSS, JavaScript படிங்க. அப்புறம் React, Node, MongoDB.
            </div>
          </div>
        </div>
      </header>

      <section className="lp-section">
        <h2>Everything you need to <span className="grad-text">study smarter</span></h2>
        <p className="lp-sub">Simple, fast and built for you.</p>
        <div className="lp-grid">
          {features.map(([icon, title, text]) => (
            <div className="lp-card" key={title}>
              <div className="lp-icon">{icon}</div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-section">
        <h2>How it works</h2>
        <p className="lp-sub">Three simple steps.</p>
        <div className="lp-grid">
          {steps.map(([num, title, text]) => (
            <div className="lp-card" key={num}>
              <div className="lp-step-num">{num}</div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="lp-cta-box">
        <h2>Ready to ask your first question?</h2>
        <p>Free to try. Takes five seconds.</p>
        <button className="lp-btn primary" onClick={onStart}>Start chatting →</button>
      </section>

      <footer className="lp-footer">Built with React, Node.js, MongoDB and Gemini</footer>
    </div>
  );
}

export default Landing;