'use client';

import { useActionState } from "react";
import { login } from "../actions/auth";

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <section className="card login-card">
      <span className="badge" style={{ color: "#1b8c3e", width: "fit-content" }}>
        Accès sécurisé
      </span>
      <h1 style={{ marginBottom: "0.5rem" }}>Connexion TaskFlow</h1>
      <p className="muted" style={{ marginTop: 0 }}>
        Connectez-vous pour accéder au dashboard protégé.
      </p>

      {state?.error ? <p className="error">{state.error}</p> : null}

      <form action={formAction} className="stack" style={{ marginTop: "1.25rem" }}>
        <input name="email" type="email" placeholder="Email" required />
        <input name="password" type="password" placeholder="Mot de passe" required />
        <button type="submit" disabled={pending} className="button">
          {pending ? "Connexion..." : "Se connecter"}
        </button>
      </form>
    </section>
  );
}