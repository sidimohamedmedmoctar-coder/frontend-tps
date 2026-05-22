// =============================================================
// LoginCompare.tsx — Permet de basculer entre les 3 versions du Login
// =============================================================
// Outil pédagogique pour tester côte à côte :
// - Login (CSS Modules - séance 3)
// - LoginMUI (Material UI)
// - LoginBS (React Bootstrap)
//
// On bascule via un state local. Idéal pour comparer le visuel.
// =============================================================

import { useState } from 'react';
import Login from './Login';
import LoginMUI from './LoginMUI';
import LoginBS from './LoginBS';

type Version = 'css' | 'mui' | 'bootstrap';

export default function LoginCompare() {
  const [version, setVersion] = useState<Version>('css');

  return (
    <>
      {/* Barre flottante de sélection en haut */}
      <div style={{
        position: 'fixed',
        top: 10,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        background: 'white',
        padding: '8px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
        display: 'flex',
        gap: '4px'
      }}>
        <button
          onClick={() => setVersion('css')}
          style={{
            padding: '6px 12px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            background: version === 'css' ? '#1B8C3E' : '#eee',
            color: version === 'css' ? 'white' : '#333',
            fontSize: '0.85rem'
          }}
        >
          CSS Modules
        </button>
        <button
          onClick={() => setVersion('mui')}
          style={{
            padding: '6px 12px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            background: version === 'mui' ? '#1B8C3E' : '#eee',
            color: version === 'mui' ? 'white' : '#333',
            fontSize: '0.85rem'
          }}
        >
          Material UI
        </button>
        <button
          onClick={() => setVersion('bootstrap')}
          style={{
            padding: '6px 12px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            background: version === 'bootstrap' ? '#1B8C3E' : '#eee',
            color: version === 'bootstrap' ? 'white' : '#333',
            fontSize: '0.85rem'
          }}
        >
          Bootstrap
        </button>
      </div>

      {/* Affichage de la version sélectionnée */}
      {version === 'css' && <Login />}
      {version === 'mui' && <LoginMUI />}
      {version === 'bootstrap' && <LoginBS />}
    </>
  );
}
