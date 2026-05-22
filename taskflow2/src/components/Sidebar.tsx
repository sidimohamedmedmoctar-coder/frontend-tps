// =============================================================
// Sidebar.tsx — Liste des projets avec navigation
// =============================================================
// Chaque projet devient un lien vers /projects/:id grâce à <NavLink>.
// NavLink ajoute automatiquement une classe "active" quand l'URL correspond.
// =============================================================

import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

interface Project {
  id: string;
  name: string;
  color: string;
}

interface SidebarProps {
  projects: Project[];
  isOpen: boolean;
}

export default function Sidebar({ projects, isOpen }: SidebarProps) {
  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : styles.closed}`}>
      <h2 className={styles.title}>Mes Projets</h2>
      <ul className={styles.list}>
        {projects.map(p => (
          <li key={p.id}>
            {/*
              <NavLink> est comme <Link> mais avec en plus :
              - un état "isActive" quand l'URL courante matche le `to`
              - className peut être une FONCTION qui reçoit { isActive }
                → on applique conditionnellement la classe .active
            */}
            <NavLink
              to={`/projects/${p.id}`}
              className={({ isActive }) =>
                `${styles.item} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles.dot} style={{ background: p.color }} />
              {p.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}
