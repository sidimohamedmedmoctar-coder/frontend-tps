// =============================================================
// api/axios.ts — Instance Axios + gestion automatique du token JWT
// =============================================================
// Avant : on devait ajouter manuellement le header Authorization à chaque requête.
// Maintenant : on configure le header par défaut UNE FOIS, Axios l'envoie automatiquement
// avec toutes les requêtes suivantes. C'est un mini-intercepteur via les "default headers".
// =============================================================

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 5000,
});

// =============================================================
// setAuthToken — Mettre à jour le header Authorization globalement
// =============================================================
// On appelle cette fonction quand le token change (login → token, logout → null).
//
// api.defaults.headers.common = headers envoyés à TOUTES les requêtes
// (peu importe la méthode : GET, POST, PUT, DELETE...)
//
// Format standard : "Authorization: Bearer <token>"
// "Bearer" = type d'authentification "porteur" (RFC 6750)
// → le serveur sait que ce qui suit est un token JWT
// =============================================================
export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    // Si pas de token (logout), on retire le header
    delete api.defaults.headers.common['Authorization'];
  }
}

export default api;