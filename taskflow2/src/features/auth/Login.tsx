// =============================================================
// Login.tsx — Page de connexion (migrée vers Axios + Router)
// =============================================================
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import api from '../../api/axios';
import styles from './Login.module.css';

export default function Login() {
  // useNavigate : hook qui retourne une fonction pour naviguer programmatiquement
  // (ex: après un fetch réussi, dans un setTimeout...)
  const navigate = useNavigate();

  // useLocation : récupère l'objet location courant
  // On y trouve location.state qui contient les données passées par <Navigate state={...} />
  const location = useLocation();

  const { state, dispatch } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Récupération du chemin d'où l'user vient (passé par ProtectedRoute)
  // S'il a tenté d'accéder à /projects/5 sans être connecté, "from" vaut "/projects/5"
  // → après login, on le renvoie là-bas plutôt que sur /dashboard
  // Si l'user vient direct sur /login, "from" est undefined → fallback sur /dashboard
  const from = (location.state as any)?.from || '/dashboard';

  // useEffect : déclenché quand state.user change
  // → Quand le login réussit (LOGIN_SUCCESS), state.user passe de null à User
  //   → on redirige automatiquement vers la page demandée
  // → Si l'user est DÉJÀ connecté et arrive sur /login, on le redirige aussi
  useEffect(() => {
    if (state.user) {
      // ✅ BUG CORRIGÉ : on ajoute { replace: true }
      //
      // Sans replace : navigate(from) ajoute /dashboard à l'historique APRÈS /login.
      //   Historique : [..., /login, /dashboard]
      //   Si l'user fait "Retour", il revient sur /login alors qu'il est connecté.
      //   → Le useEffect le re-redirige instantanément, mais l'url clignote = mauvaise UX.
      //
      // Avec replace : navigate REMPLACE /login dans l'historique par /dashboard.
      //   Historique : [..., /dashboard]
      //   "Retour" renvoie à la page d'avant /login → comportement attendu.
      navigate(from, { replace: true });
    }
  }, [state.user, navigate, from]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    dispatch({ type: 'LOGIN_START' });

    try {
      // ✨ Axios remplace fetch :
      // - api.get() retourne une Promise<AxiosResponse>
      // - Destructuration { data: users } = on extrait directement le body parsé
      // - Pas besoin de await res.json() !
      // - Renommage "data" → "users" pour la lisibilité
      const { data: users } = await api.get(`/users?email=${email}`);

      if (users.length === 0 || users[0].password !== password) {
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: 'Email ou mot de passe incorrect'
        });
        return;
      }

      // On retire le password avant de stocker le user (sécurité)
      const { password: _, ...user } = users[0];
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
      // → Le useEffect ci-dessus va détecter le changement de state.user
      //   et faire la redirection
    } catch {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur serveur' });
    }
  }

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h1 className={styles.title}>TaskFlow</h1>
        <p className={styles.subtitle}>Connectez-vous pour continuer</p>

        {state.error && <div className={styles.error}>{state.error}</div>}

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
          disabled={state.loading}
        >
          {state.loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>
    </div>
  );
}
