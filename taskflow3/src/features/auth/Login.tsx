// =============================================================
// Login.tsx — Page de connexion (Redux + JWT simulé)
// =============================================================
// Changements depuis la séance 4 :
// 1. useAuth() → useSelector() + useDispatch() de react-redux
// 2. dispatch({ type: '...' }) → dispatch(loginStart()) avec les actions générées
// 3. Génération d'un JWT simulé après login réussi
// =============================================================

import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../../store';
import { loginStart, loginSuccess, loginFailure } from './authSlice';
import api from '../../api/axios';
import styles from './Login.module.css';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // useDispatch : retourne la fonction dispatch du store
  // Plus tard, on l'utilisera : dispatch(loginStart()), etc.
  const dispatch = useDispatch();

  // useSelector : sélectionne une portion du state global
  // (state: RootState) => state.auth → on récupère TOUT le slice auth
  // On destructure user, loading, error pour les utiliser dans le JSX
  const { user, loading, error } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const from = (location.state as any)?.from || '/dashboard';

  // Redirection si déjà connecté (séance 3)
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    dispatch(loginStart());  // équivalent de dispatch({ type: 'auth/loginStart' })

    try {
      const { data: users } = await api.get(`/users?email=${email}`);

      if (users.length === 0 || users[0].password !== password) {
        dispatch(loginFailure('Email ou mot de passe incorrect'));
        return;
      }

      // On retire le password avant de le stocker
      const { password: _, ...cleanUser } = users[0];

      // =====================================================
      // 🆕 GÉNÉRATION D'UN JWT SIMULÉ
      // =====================================================
      // ⚠️ EN PRODUCTION, le SERVEUR génère le token, signé avec une clé secrète.
      // Ici on simule côté client juste pour comprendre le flux.
      //
      // Un JWT a 3 parties : header.payload.signature (séparées par des points)
      // On simule juste le payload encodé en base64.
      //
      // btoa() = "Binary to ASCII" : encode une string en base64
      // → ça donne une chaîne qui RESSEMBLE à un vrai JWT, mais sans signature.
      // =====================================================
      const fakeToken = btoa(JSON.stringify({
        userId: cleanUser.id,
        email: cleanUser.email,
        role: 'admin',
        exp: Date.now() + 3600000  // expiration dans 1h (timestamp)
      }));

      // dispatch(loginSuccess({...})) : envoie l'action avec le payload
      // Le store met à jour state.auth.user ET state.auth.token
      // → main.tsx (subscribe) détecte le changement de token
      // → setAuthToken() injecte le header Authorization dans Axios
      // → Toutes les requêtes suivantes envoient automatiquement le token !
      dispatch(loginSuccess({ user: cleanUser, token: fakeToken }));
    } catch {
      dispatch(loginFailure('Erreur serveur'));
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>TaskFlow</h1>
        <p className={styles.subtitle}>Connectez-vous pour continuer</p>

        {error && <div className={styles.error}>{error}</div>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className={styles.input}
          required
        />
        <button
          type="submit"
          className={styles.button}
          disabled={loading}
        >
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}
