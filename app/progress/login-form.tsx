"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/progress/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setPassword("");
        router.refresh();
        return;
      }
      setError(data.error || "Wrong password.");
    } catch {
      setError("Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label htmlFor="progress-password" className="label text-faint block">
        Password
      </label>
      <input
        id="progress-password"
        type="password"
        autoFocus
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? "progress-password-error" : undefined}
        className="w-full rounded-md border border-line bg-bg px-3 py-2 font-mono text-sm text-ink
                   placeholder:text-faint focus-visible:outline-none focus-visible:border-accent"
        placeholder="••••••••••"
      />
      {error && (
        <p id="progress-password-error" role="alert" className="font-mono text-[11px] text-red-400">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={busy || password.length === 0}
        className="w-full rounded-md border border-accent/40 bg-accent/10 px-3 py-2 font-heading text-sm
                   uppercase tracking-wide text-accent transition-colors
                   hover:border-accent disabled:opacity-40 disabled:cursor-not-allowed
                   focus-visible:outline-none"
      >
        {busy ? "Checking…" : "Unlock"}
      </button>
    </form>
  );
}

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        setBusy(true);
        await fetch("/api/progress/auth", { method: "DELETE" }).catch(() => {});
        router.refresh();
        setBusy(false);
      }}
      className="font-mono text-[11px] text-faint hover:text-accent transition-colors
                 focus-visible:outline-none"
    >
      {busy ? "locking…" : "lock"}
    </button>
  );
}
