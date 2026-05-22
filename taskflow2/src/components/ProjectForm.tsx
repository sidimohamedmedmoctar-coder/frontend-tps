// =============================================================
// ProjectForm.tsx — Formulaire réutilisable (création + édition)
// =============================================================
// Un seul formulaire utilisé pour DEUX cas :
//   - Création : initialName="" → l'user tape un nouveau nom → POST
//   - Édition  : initialName="App Mobile" → l'user modifie → PUT
//
// Le composant ne sait PAS s'il crée ou édite : il appelle juste onSubmit.
// C'est le PARENT qui décide quoi faire (POST ou PUT).
// =============================================================

import { useState } from 'react';
import styles from './ProjectForm.module.css';

interface ProjectFormProps {
  initialName?: string;       // valeur de départ du nom (vide = création)
  initialColor?: string;      // valeur de départ de la couleur
  onSubmit: (name: string, color: string) => void;  // callback de soumission
  onCancel: () => void;       // callback d'annulation
  submitLabel: string;        // texte du bouton ("Créer" ou "Modifier")
}

export default function ProjectForm({
  initialName = '',           // valeur par défaut TS si non fournie
  initialColor = '#3498db',
  onSubmit,
  onCancel,
  submitLabel
}: ProjectFormProps) {
  // useState avec valeurs initiales venant des props
  // → si on édite un projet existant, le formulaire est pré-rempli
  const [name, setName] = useState(initialName);
  const [color, setColor] = useState(initialColor);

  function handleSubmit(e: React.FormEvent) {
    // ✅ BUG CORRIGÉ : on ajoute e.preventDefault()
    //
    // Sans cette ligne, le formulaire est soumis au navigateur :
    //   → rechargement de la page
    //   → toute l'app redémarre, on perd l'état React
    //   → l'user ne voit jamais le nouveau projet
    //
    // C'est exactement le même bug qu'on aurait avec n'importe quel <form>
    // dans une SPA. RÈGLE : TOUJOURS preventDefault au début d'un onSubmit.
    e.preventDefault();

    // On délègue au parent : "voilà les valeurs, fais ce que tu veux avec"
    onSubmit(name, color);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Nom du projet"
        className={styles.input}
        required
      />
      <input
        type="color"                       // input HTML5 spécialisé pour les couleurs
        value={color}
        onChange={e => setColor(e.target.value)}
        className={styles.colorPicker}
      />
      <button type="submit" className={styles.submit}>{submitLabel}</button>
      {/* type="button" empêche que ce bouton soumette le formulaire */}
      <button type="button" onClick={onCancel} className={styles.cancel}>
        Annuler
      </button>
    </form>
  );
}
