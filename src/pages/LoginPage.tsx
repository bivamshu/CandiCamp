
import { useState, type FormEvent } from "react";
import { LockKeyhole, Mail, ShieldCheck } from "lucide-react";

import { supabase } from "../lib/supabase";
import { useAuth } from "../auth/AuthProvider";

import "./LoginPage.css";

export default function LoginPage() {
  const { user, loading: authLoading, signOut } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        throw error;
      }

      setSuccessMessage("Login successful. Your session is now active.");
      setPassword("");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to sign in. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await signOut();
      setEmail("");
      setPassword("");
      setSuccessMessage("You have been logged out.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Logout failed."
      );
    }
  }

  if (authLoading) {
    return (
      <main className="login-page">
        <div className="login-card">
          <p>Checking your session...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-brand">
          <div className="login-brand-mark">C</div>
          <span>CandiCamp</span>
        </div>

        <div className="login-heading">
          <div className="login-icon">
            <ShieldCheck size={24} />
          </div>

          <p className="login-eyebrow">CAMPAIGN MANAGEMENT PLATFORM</p>
          <h1>{user ? "You're signed in" : "Welcome back"}</h1>

          <p className="login-description">
            {user
              ? "Your CandiCamp account is authenticated."
              : "Sign in to access your campaign workspace."}
          </p>
        </div>

        {user ? (
          <div className="login-authenticated">
            <div className="login-user">
              <span className="login-user-label">SIGNED IN AS</span>
              <strong>{user.email}</strong>
            </div>

            <p className="login-success">
              Your authentication session is active.
            </p>

            <button
              type="button"
              className="login-submit"
              onClick={handleLogout}
            >
              Log out
            </button>
          </div>
        ) : (
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>

            <div className="login-input-wrap">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="login-password">Password</label>

            <div className="login-input-wrap">
              <LockKeyhole size={18} />
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {errorMessage && (
              <p className="login-error" role="alert">
                {errorMessage}
              </p>
            )}

            {successMessage && (
              <p className="login-success" role="status">
                {successMessage}
              </p>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={submitting}
            >
              {submitting ? "Signing in..." : "Sign in"}
            </button>
          </form>
        )}

        {errorMessage && user && (
          <p className="login-error" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="login-footer">
          <span>SECURE ACCESS</span>
          <span>Powered by Supabase Auth</span>
        </div>
      </section>
    </main>
  );
}
