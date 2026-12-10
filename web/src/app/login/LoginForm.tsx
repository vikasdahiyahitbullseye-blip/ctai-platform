"use client";
import { useActionState } from "react";
import { login } from "../actions/auth";

const field = "mt-1 w-full rounded-2xl border-2 border-line bg-surface px-4 py-2.5 font-semibold outline-none focus:border-brand";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="space-y-4 rounded-3xl border-2 border-line bg-surface p-6 shadow-sm">
      <label className="block">
        <span className="text-sm font-extrabold">Username</span>
        <input name="username" autoComplete="username" required className={field} />
      </label>
      <label className="block">
        <span className="text-sm font-extrabold">Password</span>
        <input name="password" type="password" autoComplete="current-password" required className={field} />
      </label>
      {state?.error && <p className="text-sm font-bold text-bad" role="alert">{state.error}</p>}
      <button className="kbtn w-full" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
