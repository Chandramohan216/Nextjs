'use client';

import { ChangeEvent, FormEvent, useState } from "react";

const providers = [
  { name: "Google", action: "Continue with Google" },
  { name: "GitHub", action: "Continue with GitHub" },
  { name: "SSO", action: "Use company SSO" },
];

export default function LoginForm() {
  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message?: string;
  }>({
    type: "idle",
  });
  const isSignup = mode === "signup";

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const recordLogin = async (payload: { email: string; password: string; provider?: string }) => {
    setStatus({ type: "loading", message: "Saving login attempt..." });
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.message ?? "Unable to store login.");
      }
      setStatus({ type: "success", message: body.message ?? "Login recorded." });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error.";
      setStatus({ type: "error", message });
    }
  };

  const signupUser = async (payload: { email: string; password: string }) => {
    setStatus({ type: "loading", message: "Creating Supabase user..." });
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json();
      if (!response.ok) {
        throw new Error(body.message ?? "Unable to create user.");
      }
      setStatus({
        type: "success",
        message: body.message ?? "Signup complete. Check your inbox for confirmation.",
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected error.";
      setStatus({ type: "error", message });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSignup) {
      await signupUser({ email: formValues.email, password: formValues.password });
    } else {
      await recordLogin({
        email: formValues.email,
        password: formValues.password,
      });
    }
    setFormValues((prev) => ({ ...prev, password: "" }));
  };

  const handleProvider = async (providerName: string) => {
    const pseudoPassword =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2);
    await recordLogin({
      email: formValues.email || `${providerName.toLowerCase()}@example.test`,
      password: pseudoPassword,
      provider: providerName,
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
      <main className="mx-auto grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/40 shadow-2xl shadow-slate-950/70 backdrop-blur lg:grid-cols-2">
        <section className="relative hidden flex-col justify-between bg-gradient-to-b from-lime-100 via-lime-200 to-lime-400 px-10 py-12 text-slate-900 lg:flex">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-100/80">QA cockpit</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight">
              Sign in to orchestrate your test lab.
            </h1>
            <p className="mt-3 text-base text-white/80">
              All runs, analytics, and approvals live in one place. Connect staging environments,
              share reports with PMs, or trigger automated regression suites.
            </p>
          </div>
          <ul className="space-y-4 text-sm text-white/80">
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              SOC 2 Type II controls verified on Mar 01, 2026.
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-sky-300" />
              24/7 support through Slack connect.
            </li>
            <li className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-fuchsia-300" />
              Zero-config setup for existing Next.js projects.
            </li>
          </ul>
          <p className="text-xs text-white/60">Need access? Have an admin invite you directly.</p>
        </section>

        <section className="flex flex-col gap-8 px-8 py-12 sm:px-12">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/80">
              {isSignup ? "Create account" : "Welcome back"}
            </p>
            <h2 className="mt-2 text-3xl font-semibold">
              {isSignup ? "Join the QA cockpit" : "Log in to continue"}
            </h2>
            <p className="mt-3 text-sm text-white/70">
              {isSignup
                ? "Sign up with your work email. Supabase will track the user so you can verify it later."
                : "Use the email tied to your QA workspace. We will send a magic code to confirm it is you."}
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-white/90">
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@company.com"
                value={formValues.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/50 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
              />
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium text-white/90">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formValues.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-white/50 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/40"
              />
              <div className="mt-2 text-right text-xs text-cyan-200/90 hover:text-cyan-100">
                Forgot password?
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-cyan-400/90 px-6 py-3 text-base font-semibold text-slate-950 shadow-lg shadow-cyan-400/40 transition hover:bg-cyan-300"
            >
              {status.type === "loading"
                ? isSignup
                  ? "Creating..."
                  : "Saving..."
                : isSignup
                  ? "Create account"
                  : "Continue"}
            </button>
          </form>

          <div className="text-center text-sm text-white/70">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  className="text-cyan-200 underline-offset-4 hover:text-cyan-100"
                  onClick={() => {
                    setMode("login");
                    setStatus({ type: "idle" });
                  }}
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                Need an account?{" "}
                <button
                  type="button"
                  className="text-cyan-200 underline-offset-4 hover:text-cyan-100"
                  onClick={() => {
                    setMode("signup");
                    setStatus({ type: "idle" });
                  }}
                >
                  Create one
                </button>
              </>
            )}
          </div>

          {status.type !== "idle" && status.message && (
            <div
              className={`rounded-2xl border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-emerald-400/60 text-emerald-200"
                  : "border-rose-400/60 text-rose-200"
              }`}
            >
              {status.message}
            </div>
          )}

          {!isSignup && (
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">Other options</p>
              <div className="grid gap-3">
                {providers.map((provider) => (
                  <button
                    key={provider.name}
                    type="button"
                    onClick={() => handleProvider(provider.name)}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/90 transition hover:border-cyan-200/60 hover:text-white"
                  >
                    {provider.action}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="text-center text-xs text-white/60">
            By logging in you agree to the{" "}
            <a className="underline decoration-dotted underline-offset-4">Acceptable Use Policy</a>.
          </p>
        </section>
      </main>
    </div>
  );
}
