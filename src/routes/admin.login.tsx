import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { inputClass, labelClass } from "@/components/site/EnquiryForm";
import { Icon } from "@/components/site/Icon";
import { Emblem } from "@/components/site/Logo";
import { btn } from "@/components/site/ui";
import { DEMO_PASSWORD, DEMO_USERNAME, checkLogin, endSession, hasSession, startSession } from "@/lib/school/auth";
import { pageHead } from "@/lib/school/seo";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [...pageHead("Admin Login", "Demo admin sign-in.").meta, { name: "robots", content: "noindex" }] }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    setSignedIn(hasSession());
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const result = checkLogin(username, password);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError("");
    startSession();
    setSignedIn(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-primary px-5 py-12">
      <div className="w-full max-w-md rounded-[2rem] bg-card p-8 shadow-lift">
        <div className="flex items-center gap-3">
          <Emblem className="h-12 w-12" />
          <h1 className="text-2xl font-semibold text-primary">Admin Login</h1>
        </div>
        <p className="mt-4 rounded-xl bg-accent/20 p-3 text-xs leading-relaxed text-primary">
          Demo-only sign-in. It runs in this browser and is not real security.
        </p>
        {signedIn ? (
          <div className="mt-6 space-y-4">
            <p role="status" className="font-semibold text-primary">You are signed in as the demo admin.</p>
            <p className="text-sm text-muted-foreground">The admin dashboard has not been built yet.</p>
            <button
              type="button"
              className={btn.navy}
              onClick={() => {
                endSession();
                setSignedIn(false);
              }}
            >
              <Icon name="logout" className="h-4 w-4" />
              Log out
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-user" className={labelClass}>Username</label>
              <input id="admin-user" className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
            </div>
            <div>
              <label htmlFor="admin-pass" className={labelClass}>Password</label>
              <div className="relative">
                <input id="admin-pass" type={show ? "text" : "password"} className={`${inputClass} pr-12`} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
                <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2 text-muted-foreground hover:text-primary">
                  <Icon name={show ? "eyeOff" : "eye"} />
                </button>
              </div>
            </div>
            {error ? <p role="alert" className="text-sm font-semibold text-destructive">{error}</p> : null}
            <button type="submit" className={`${btn.primary} w-full`}>Log in</button>
            <button
              type="button"
              className={`${btn.outline} w-full`}
              onClick={() => {
                setUsername(DEMO_USERNAME);
                setPassword(DEMO_PASSWORD);
                setError("");
              }}
            >
              Auto Fill Demo Credentials
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Username: <strong>{DEMO_USERNAME}</strong> · Password: <strong>{DEMO_PASSWORD}</strong>
            </p>
          </form>
        )}
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-secondary-deep hover:underline">
          Back to website
        </Link>
      </div>
    </main>
  );
}
