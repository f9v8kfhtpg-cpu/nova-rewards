
import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [menu, setMenu] = useState(false);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">N</span>
          NOVA <span>REWARDS</span>
        </div>
        <button className="menu" onClick={() => setMenu(!menu)}>
          ☰
        </button>
        <div className={`nav-links ${menu ? "show" : ""}`}>
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("about")}>About</button>
          <button onClick={() => setPage("rules")}>Official Rules</button>
          <button className="login" onClick={() => setPage("login")}>
            Sign In
          </button>
        </div>
      </nav>

      <main>
        {page === "home" && (
          <>
            <section className="hero">
              <div className="eyebrow">
                ✦ THE NOVA REWARDS EXPERIENCE ✦
              </div>
              <h1>
                DREAM BIG.
                <br />
                <span>WIN BIGGER.</span>
              </h1>
              <p>
                Discover the Nova Rewards $30,000 giveaway.
                Review the official rules and eligibility
                requirements before entering.
              </p>
              <div className="prize">
                <small>ANNOUNCED GRAND PRIZE</small>
                <h2>$30,000</h2>
                <span>USD CASH PRIZE</span>
              </div>
              <button
                className="gold-button"
                onClick={() => setPage("register")}
              >
                EXPLORE REGISTRATION →
              </button>
              <p className="fine">
                Participation is subject to eligibility,
                official rules and applicable laws.
              </p>
            </section>

            <section className="features">
              <h2>THE NOVA EXPERIENCE</h2>
              <div className="feature-grid">
                <article>
                  <span>✦</span>
                  <h3>Big Opportunity</h3>
                  <p>Explore our advertised $30,000 prize opportunity.</p>
                </article>
                <article>
                  <span>◇</span>
                  <h3>Transparent Rules</h3>
                  <p>Review participation requirements and conditions.</p>
                </article>
                <article>
                  <span>♧</span>
                  <h3>Secure Experience</h3>
                  <p>Registration and account security are priorities.</p>
                </article>
              </div>
            </section>
          </>
        )}

        {page === "register" && (
          <section className="form-section">
            <h2>Join Nova Rewards</h2>
            <p>Create your participant account.</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Full name" required />
              <input type="email" placeholder="Email address" required />
              <input type="password" placeholder="Create password" required />
              <p className="fee">
                Proposed registration fee: <b>$500 USD</b>
              </p>
              <p className="notice">
                The proposed fee is not currently payable.
                Entry eligibility, legal authorization and
                official terms must be confirmed before
                registration or payment can be activated.
              </p>
              <button className="gold-button" type="submit">
                CONTINUE
              </button>
            </form>
            <button className="back" onClick={() => setPage("home")}>
              ← Back to Home
            </button>
          </section>
        )}

        {page === "login" && (
          <section className="form-section">
            <h2>Welcome Back</h2>
            <p>Sign in to your Nova Rewards account.</p>
            <form onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email address" required />
              <input type="password" placeholder="Password" required />
              <button className="gold-button">SIGN IN</button>
            </form>
            <button className="back" onClick={() => setPage("home")}>
              ← Back to Home
            </button>
          </section>
        )}

        {page === "about" && (
          <section className="form-section">
            <h2>About Nova Rewards</h2>
            <p>
              Nova Rewards is a proposed giveaway platform
              focused on transparent participation and
              clearly published prize conditions.
            </p>
            <button className="back" onClick={() => setPage("home")}>
              ← Back Home
            </button>
          </section>
        )}

        {page === "rules" && (
          <section className="form-section">
            <h2>Official Rules</h2>
            <p>
              The $30,000 prize is advertised and subject
              to verification. Eligibility, sponsor identity,
              selection method, prize funding, dates and
              applicable legal approvals must be published
              before entries or payments are accepted.
            </p>
            <button className="back" onClick={() => setPage("home")}>
              ← Back Home
            </button>
          </section>
        )}
      </main>

      <footer>
        <div className="brand">NOVA <span>REWARDS</span></div>
        <p>Opportunity. Transparency. Excellence.</p>
        <small>© 2026 Nova Rewards. All rights reserved.</small>
      </footer>
    </div>
  );
}
