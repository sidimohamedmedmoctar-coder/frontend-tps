// =============================================================
// LoginBS.tsx — Version React-Bootstrap de la page Login
// =============================================================
// Implémentation de la partie "À VOUS" du TP, en miroir de LoginMUI.
// Logique IDENTIQUE, seul le JSX change.
// =============================================================

import { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { useAuth } from './AuthContext';
import api from '../../api/axios';

export default function LoginBS() {
  const { state, dispatch } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Logique 100% identique aux autres versions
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
    // <Container> Bootstrap centré verticalement et horizontalement
    // d-flex justify-content-center align-items-center = flexbox centré
    <Container
      className="d-flex justify-content-center align-items-center"
      style={{ height: '100vh' }}
    >
      {/* <Card> : équivalent du Card MUI, style Bootstrap */}
      <Card style={{ maxWidth: 400, width: '100%' }}>
        <Card.Body className="p-4">
          {/* <Card.Title> : titre de la carte */}
          <Card.Title
            className="text-center fs-3 fw-bold mb-1"
            style={{ color: '#1B8C3E' }}
          >
            TaskFlow
          </Card.Title>
          <p className="text-center text-muted small mb-3">
            Connectez-vous pour continuer
          </p>

          {/* <Alert variant="danger"> = alerte rouge Bootstrap */}
          {state.error && <Alert variant="danger">{state.error}</Alert>}

          {/* <Form> Bootstrap : formulaire stylé */}
          <Form onSubmit={handleSubmit}>
            {/* <Form.Group> regroupe label + input avec espacement */}
            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            {/* w-100 = width: 100% (utility class Bootstrap) */}
            <Button
              type="submit"
              className="w-100 fw-semibold"
              style={{
                backgroundColor: '#1B8C3E',
                borderColor: '#1B8C3E'
              }}
              disabled={state.loading}
            >
              {state.loading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
