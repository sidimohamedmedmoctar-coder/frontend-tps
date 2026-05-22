import styles from './MainContent.module.css';

// Type d'une colonne kanban
interface Column {
  id: string;
  title: string;
  tasks: string[];
}

interface MainContentProps {
  columns: Column[];
}

export default function MainContent({ columns }: MainContentProps) {
  return (
    <main className={styles.main}>
      <div className={styles.board}>
        {/* Premier .map() : itère sur les colonnes (À faire / En cours / Terminé) */}
        {columns.map(col => (
          <div key={col.id} className={styles.column}>
            {/* col.tasks.length affiche dynamiquement le nombre de tâches */}
            <h3 className={styles.colTitle}>
              {col.title} ({col.tasks.length})
            </h3>
            {/* Second .map() imbriqué : itère sur les tâches de chaque colonne */}
            {col.tasks.map((task, i) => (
              // Ici key={i} car les tâches sont des chaînes simples sans id unique
              // Idéalement il faudrait que chaque tâche soit un objet avec id
              <div key={i} className={styles.card}>{task}</div>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
