// =============================================================
// api/axios.ts — Instance Axios centralisée
// =============================================================
// Au lieu d'écrire fetch('http://localhost:4000/...') partout, on crée
// UNE SEULE instance pré-configurée. Avantages :
//
// 1. URL de base définie une fois → si elle change (prod, staging),
//    on modifie un seul fichier au lieu de 20.
// 2. Headers communs centralisés (Content-Type, Authorization...).
// 3. Timeout par défaut → la requête échoue si le serveur ne répond pas.
// 4. On peut ajouter des interceptors (logs, refresh token...) facilement.
// =============================================================

import axios from 'axios';

const api = axios.create({
  // URL de base : ajoutée automatiquement à chaque requête
  // → api.get('/projects') = GET http://localhost:4000/projects
  baseURL: 'http://localhost:4000',

  // Headers envoyés à chaque requête
  headers: { 'Content-Type': 'application/json' },

  // Timeout : si le serveur ne répond pas en 5s, Axios annule la requête
  // et lance une erreur (évite que l'app reste bloquée indéfiniment)
  timeout: 5000,
});

export default api;