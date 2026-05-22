// =============================================================
// LoginMUI.tsx — Version Material UI de la page Login
// =============================================================
// Comparer avec Login.tsx (version CSS Modules) :
// - 0 fichier CSS créé
// - Même logique métier (handleSubmit, useState, dispatch...)
// - Seul le JSX/styling change
// =============================================================

import { useState } from 'react';
import {
  Box, Card, CardContent, TextField, Button, Typography, Alert
} from '@mui/material';
import { useAuth } from './AuthContext';
import api from '../../api/axios';

export default function LoginMUI() {
  const { state, dispatch } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // ⚠️ La logique est IDENTIQUE à Login.tsx (CSS Modules) et LoginBS.tsx (Bootstrap)
  // C'est la démonstration que la lib UI ne change QUE le rendu, pas la logique.
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    dispatch({ type: 'LOGIN_START' });
    try {
      const { data: users } = await api.get(`/users?email=${email}`);
      if (users.length === 0 || users[0].password !== password) {
        dispatch({
          type: 'LOGIN_FAILURE',
          payload: 'Email ou mot de passe incorrect'
        });
        return;
      }
      const { password: _, ...user } = users[0];
      dispatch({ type: 'LOGIN_SUCCESS', payload: user });
    } catch {
      dispatch({ type: 'LOGIN_FAILURE', payload: 'Erreur serveur' });
    }
  }

  return (
    // Box plein écran centré (équivalent flexbox CSS)
    <Box sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      bgcolor: '#f0f0f0'
    }}>
      {/* <Card> : élément avec ombre et coins arrondis (style Material) */}
      <Card sx={{ maxWidth: 400, width: '100%' }}>
        <CardContent sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          p: 4   // padding 32px (4 × 8px)
        }}>
          {/* Typography variant="h4" : titre niveau 4 selon le design Material */}
          <Typography variant="h4" align="center" color="#1B8C3E" fontWeight={700}>
            TaskFlow
          </Typography>
          <Typography variant="body2" align="center" color="text.secondary">
            Connectez-vous pour continuer
          </Typography>

          {/* <Alert severity="error"> : composant d'alerte stylé (rouge ici) */}
          {state.error && <Alert severity="error">{state.error}</Alert>}

          <form onSubmit={handleSubmit} style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            {/* <TextField> : input avec label flottant intégré (style Material) */}
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Mot de passe"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              fullWidth
              required
            />
            <Button
              type="submit"
              variant="contained"     // bouton rempli (vs outlined ou text)
              fullWidth
              disabled={state.loading}
              sx={{
                bgcolor: '#1B8C3E',
                '&:hover': { bgcolor: '#157a33' }   // pseudo-classes via sx
              }}
            >
              {state.loading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
