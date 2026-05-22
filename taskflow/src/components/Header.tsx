import styles from './Header.module.css';

// =============================================================
// Props du Header
// =============================================================
// userName et onLogout sont OPTIONNELLES (le ?) car le Header pourrait
// être réutilisé ailleurs sans contexte d'auth (ex: page publique).
// =============================================================
interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  userName?: string;       // optionnel : si présent, on affiche le nom
  onLogout?: () => void;   // optionnel : si présent, on affiche le bouton
}

export default function Header({ title, onMenuClick, userName, onLogout }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick}>☰</button>
        <h1 className={styles.logo}>{title}</h1>
      </div>

      <div className={styles.right}>
        {/*
          Affichage CONDITIONNEL avec && :
          - Si userName est défini (truthy) → affiche le span
          - Sinon → n'affiche rien
        */}
        {userName && <span className={styles.userName}>{userName}</span>}

        {/* Idem pour le bouton logout */}
        {onLogout && (
          <button className={styles.logoutBtn} onClick={onLogout}>
            Déconnexion
          </button>
        )}
      </div>
    </header>
  );
}
