"use client";

import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Truck, AlertCircle } from "lucide-react";
import { loginAction } from "./actions";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="flex h-10 w-full items-center justify-center rounded-lg bg-brand-600 text-sm font-medium text-white transition-colors hover:bg-brand-700 disabled:opacity-50"
    >
      {pending ? "Signing in…" : "Sign in"}
    </button>
  );
}

export default function LoginForm({ error }: { error?: string }) {
  const [email, setEmail] = useState("alex@roadrunnerlogistics.com");
  const [password, setPassword] = useState("password123");
  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-muted p-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Truck className="h-6 w-6" />
          </span>
          <h1 className="mt-3 text-xl font-semibold text-slate-900">
            DispatchAI
          </h1>
          <p className="text-sm text-slate-500">AI Truck Dispatcher</p>
        </div>
        <form
          action={loginAction}
          className="rounded-xl border border-surface-border bg-surface p-6 shadow-sm"
        >
          {error && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
              <AlertCircle className="h-4 w-4" />
              Invalid email or password.
            </div>
          )}
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 h-10 w-full rounded-lg border border-surface-border px-3 text-sm outline-none focus:border-brand-400"
          />
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-5 h-10 w-full rounded-lg border border-surface-border px-3 text-sm outline-none focus:border-brand-400"
          />
          <SubmitButton />
          <p className="mt-4 text-center text-xs text-slate-400">
            Demo: alex@roadrunnerlogistics.com / password123
          </p>
        </form>
      </div>
    </div>
  );
}
