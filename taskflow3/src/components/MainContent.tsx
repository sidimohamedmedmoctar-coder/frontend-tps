// =============================================================
// MainContent.tsx — Tableau Kanban avec React.memo
// =============================================================
// React.memo : optimisation qui MÉMOISE le rendu d'un composant.
// → Si les props n'ont pas changé (comparaison shallow), React saute le re-render.
//
// Sans memo : MainContent se re-render à CHAQUE re-render du parent
//             (même si ses props sont identiques)
// Avec memo : il ne se re-render QUE si ses props changent.
// =============================================================

import { memo } from 'react';
import styles from './MainContent.module.css';

interface Column {
  id: string;
  title: string;
  tasks: string[];
}

interface MainContentProps {
  columns: Column[];
}

function MainContent({ columns }: MainContentProps) {
  // 🔍 console.log pour observer les re-renders (à retirer en prod)
  // Avec memo : ne s'affiche QUE quand columns change réellement
  console.log('MainContent re-render');

  return (
    <main className={styles.main}>
      <div className={styles.board}>
        {columns.map(col => (
          <div key={col.id} className={styles.column}>
            <h3 className={styles.colTitle}>
              {col.title} ({col.tasks.length})
            </h3>
            {col.tasks.map((task, i) => (
              <div key={i} className={styles.card}>{task}</div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}

// =============================================================
// memo(Component) : enveloppe le composant avec une comparaison de props
// =============================================================
// React.memo compare SHALLOW (au premier niveau) :
//   - props.columns === prevProps.columns ?
//   - Pour les objets/tableaux, compare les RÉFÉRENCES, pas le contenu.
//
// → Si le parent passe `columns={projects}` et que projects n'a pas changé
//   de référence (donc setProjects() n'a pas été appelé), on saute le render.
//
// → Si le parent re-render mais columns reste le même tableau, MainContent
//   ne re-render PAS. C'est ce qu'on veut quand on toggle la sidebar.
// =============================================================
export default memo(MainContent);
