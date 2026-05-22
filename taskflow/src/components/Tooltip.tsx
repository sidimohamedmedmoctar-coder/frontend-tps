// =============================================================
// Tooltip.tsx — DEMO pédagogique : useEffect vs useLayoutEffect
// =============================================================
// Objectif : observer le "flash visuel" qui se produit avec useEffect
// quand on doit mesurer le DOM (taille/position) et repositionner un
// élément. useLayoutEffect règle le problème.
// =============================================================

import { useState, useLayoutEffect, useEffect, useRef } from 'react';

export default function Tooltip() {
  // Position calculée du tooltip (en pixels)
  const [position, setPosition] = useState({ top: 0, left: 0 });

  // Bascule entre useEffect (false) et useLayoutEffect (true)
  const [useLayout, setUseLayout] = useState(false);

  // useRef : référence directe vers un élément DOM.
  // Différent de useState : changer .current ne déclenche PAS de re-render.
  // Idéal pour mesurer un élément sans réagir au changement.
  const buttonRef = useRef<HTMLButtonElement>(null);

  // ===== Version useEffect : flash visible =====
  // useEffect s'exécute APRÈS que le navigateur ait peint l'écran.
  // Donc l'utilisateur voit (1) tooltip à 0,0, puis (2) tooltip repositionné.
  useEffect(() => {
    if (useLayout) return; // mode désactivé : on ne fait rien
    if (buttonRef.current) {
      // getBoundingClientRect = mesure DOM réelle (taille + position)
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({ top: rect.bottom + 8, left: rect.left });
    }
  }, [useLayout]);

  // ===== Version useLayoutEffect : pas de flash =====
  // useLayoutEffect s'exécute APRÈS le commit DOM mais AVANT le paint navigateur.
  // L'utilisateur ne voit donc JAMAIS la position 0,0 → pas de flash.
  useLayoutEffect(() => {
    if (!useLayout) return; // mode désactivé
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({ top: rect.bottom + 8, left: rect.left });
    }
  }, [useLayout]);

  return (
    <div style={{ padding: '2rem' }}>
      <button onClick={() => {
        // Remet à 0,0 pour pouvoir observer le flash à chaque bascule
        setPosition({ top: 0, left: 0 });
        setUseLayout(prev => !prev);
      }}>
        Basculer : {useLayout ? 'useLayoutEffect' : 'useEffect'}
      </button>

      <br /><br />

      {/* Le bouton qu'on mesure. ref={buttonRef} attache la référence */}
      <button ref={buttonRef}>Survolez-moi</button>

      {/* Le tooltip positionné dynamiquement */}
      <div style={{
        position: 'fixed',
        top: position.top,
        left: position.left,
        // Visuel : ROUGE quand encore à 0,0 (flash), gris quand bien positionné
        background: position.top === 0 ? 'red' : '#333',
        color: 'white',
        padding: '0.5rem 1rem',
        borderRadius: '6px',
        transition: 'none', // pas de transition pour bien voir le saut
      }}>
        {position.top === 0 ? '⚡ FLASH (0,0)' : 'Info-bulle positionnée !'}
      </div>
    </div>
  );
}
