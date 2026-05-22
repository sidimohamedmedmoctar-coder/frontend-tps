// =============================================================
// Header.tsx — Barre du haut avec user + logout
// =============================================================
// Note : ce composant reste "présentationnel" — il ne consomme PAS Redux.
// Il reçoit userName et onLogout en PROPS depuis le parent (Dashboard).
// → Composant réutilisable et facile à tester.
//
// On NE met PAS React.memo ici car le composant est très léger et reçoit
// onLogout en prop (qui changerait de référence à chaque render parent
// sauf si memoisée avec useCallback). Le coût de la comparaison serait
// proche du coût du render lui-même.
// =============================================================

import styles from './Header.module.css';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  userName?: string;
  onLogout?: () => void;
}

export default function Header({ title, onMenuClick, userName, onLogout }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick}>☰</button>
        <h1 className={styles.logo}>{title}</h1>
      </div>

      <div className={styles.right}>
        {userName && <span className={styles.userName}>{userName}</span>}
        {onLogout && (
          <button className={styles.logoutBtn} onClick={onLogout}>
            Déconnexion
          </button>
        )}
      </div>
    </header>
  );
}
