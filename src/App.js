
import React, { useState } from "react";
import "./App.css";
import { supabase } from "./supabaseClient";

export default function App() {
  const [page, setPage] = useState("home");
  const [menu, setMenu] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim()
          },
          emailRedirectTo: window.location.origin
        }
      });

      if (error) throw error;

      setMessage(
        "Your account has been created. Please check your email and click the verification link before signing in."
      );

      setFullName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const { error } =
        await supabase.auth.signInWithPassword({
          email: loginEmail.trim(),
          password: loginPassword
        });

      if (error) throw error;

      setMessage("You are signed in successfully.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="brand">
          <span className="brand-icon">N</span>
          NOVA <span>REWARDS</span>
        </div>

        <button
          className="menu"
          onClick={() => setMenu(!menu)}
        >
          ☰
        </button>

        <div className={`nav-links ${menu ? "show" : ""}`}>
          <button onClick={() => {
            setPage("home");
            setMessage("");
          }}>
            Home
          </button>

          <button onClick={() => {
            setPage("about");
            setMessage("");
          }}>
            About
          </button>

          <button onClick={() => {
            setPage("rules");
            setMessage("");
          }}>
            Official Rules
          </button>

          <button
            className="login"
            onClick={() => {
              setPage("login");
              setMessage("");
            }}
          >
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
                onClick={() => {
                  setPage("register");
                  setMessage("");
                }}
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
                  <p>
                    Explore our advertised $30,000 prize opportunity.
                  </p>
                </article>

                <article>
                  <span>◇</span>
                  <h3>Transparent Rules</h3>
                  <p>
                    Review participation requirements and conditions.
                  </p>
                </article>

                <article>
                  <span>♧</span>
                  <h3>Secure Experience</h3>
                  <p>
                    Registration and account security are priorities.
                  </p>
                </article>
              </div>
            </section>
          </>
        )}

        {page === "register" && (
          <section className="form-section">
            <h2>Join Nova Rewards</h2>
            <p>Create your participant account.</p>

            <form onSubmit={handleRegister}>
              <input
                type="text"
                placeholder="Full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
                required
              />

              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <input
                type="password"
                placeholder="Create password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                minLength={6}
                required
              />

              <p className="fee">
                Proposed registration fee: <b>$500 USD</b>
              </p>

              <p className="notice">
                The proposed fee is not currently payable.
                Entry eligibility, legal authorization and
                official terms must be confirmed before
                registration or payment can be activated.
              </p>

              {message && (
                <p className="notice" role="status">
                  {message}
                </p>
              )}

              <button
                className="gold-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "PLEASE WAIT..." : "CONTINUE"}
              </button>
            </form>

            <button
              className="back"
              onClick={() => {
                setPage("home");
                setMessage("");
              }}
            >
              ← Back to Home
            </button>
          </section>
        )}

        {page === "login" && (
          <section className="form-section">
            <h2>Welcome Back</h2>
            <p>Sign in to your Nova Rewards account.</p>

            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email address"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                autoComplete="email"
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              {message && (
                <p className="notice" role="status">
                  {message}
                </p>
              )}

              <button
                className="gold-button"
                type="submit"
                disabled={loading}
              >
                {loading ? "PLEASE WAIT..." : "SIGN IN"}
              </button>
            </form>

            <button
              className="back"
              onClick={() => {
                setPage("home");
                setMessage("");
              }}
            >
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

            <button
              className="back"
              onClick={() => setPage("home")}
            >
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

            <button
              className="back"
              onClick={() => setPage("home")}
            >
              ← Back Home
            </button>
          </section>
        )}
      </main>

      <footer>
        <div className="brand">
          NOVA <span>REWARDS</span>
        </div>

        <p>Opportunity. Transparency. Excellence.</p>

        <small>
          © 2026 Nova Rewards. All rights reserved.
        </small>
      </footer>
    </div>
  );
}
