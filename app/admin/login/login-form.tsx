"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const initialState: LoginState = {};

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(login, initialState);

  return (
    <form action={formAction} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <input type="hidden" name="next" value={next} />
      <label>
        Password
        <input
          type="password"
          name="password"
          required
          autoFocus
          style={{ display: "block", width: "100%", padding: 8, marginTop: 4 }}
        />
      </label>
      {state.error && <p style={{ color: "crimson" }}>{state.error}</p>}
      <button type="submit" disabled={pending} style={{ padding: 8 }}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
