'use client';

import { logoutAction } from "../actions/auth";

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button type="submit" className="ghost-button">
        Déconnexion
      </button>
    </form>
  );
}