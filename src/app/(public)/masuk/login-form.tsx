"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "@/actions/auth";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error && <div className="alert-error">{state.error}</div>}

      <div>
        <label className="label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="input"
          defaultValue={state.email ?? ""}
          autoComplete="username"
          required
        />
      </div>

      <div>
        <label className="label" htmlFor="password">
          Kata sandi
        </label>
        <input
          id="password"
          name="password"
          type="password"
          className="input"
          autoComplete="current-password"
          required
        />
      </div>

      <button type="submit" className="btn-primary w-full py-3" disabled={pending}>
        {pending ? "Memeriksa..." : "Masuk dashboard"}
      </button>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Dengan masuk, kamu menyetujui penggunaan data sesuai kewenangan peran. Jangan bagikan
        kredensial kepada pihak yang tidak berwenang.
      </p>
    </form>
  );
}
