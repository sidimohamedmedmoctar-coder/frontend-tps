// =============================================================
// HeaderBS.tsx — Version Bootstrap du Header
// =============================================================
// Bootstrap fonctionne avec un système de CLASSES UTILITAIRES :
// "px-3" = padding horizontal niveau 3
// "ms-auto" = margin-start auto (pousse à droite)
// "d-flex" = display: flex
// "align-items-center" = align-items: center
//
// react-bootstrap fournit des composants React qui utilisent ces classes
// en interne, mais on peut aussi en ajouter via className.
//
// Différence majeure avec MUI :
// MUI = composants + système sx={{}} (style en JS)
// Bootstrap = composants + classes utilitaires (style en CSS)
// =============================================================

import { Navbar, Container, Button, Nav } from 'react-bootstrap';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  userName?: string;
  onLogout?: () => void;
}

export default function HeaderBS({ title, onMenuClick, userName, onLogout }: HeaderProps) {
  return (
    // <Navbar> : barre de navigation Bootstrap
    // bg="success" = couleur de fond verte (palette Bootstrap)
    // variant="dark" = texte clair sur fond sombre
    // className="px-3" = padding horizontal de 1rem
    <Navbar bg="success" variant="dark" className="px-3">
      {/* <Container fluid> : conteneur pleine largeur avec padding latéral */}
      <Container fluid>
        <Button variant="outline-light" size="sm" onClick={onMenuClick}>
          ☰
        </Button>

        {/* <Navbar.Brand> : titre de la barre */}
        {/* ms-3 = margin-start (gauche) niveau 3, fw-bold = font-weight bold */}
        <Navbar.Brand className="ms-3 fw-bold">{title}</Navbar.Brand>

        {/* <Nav> : conteneur de liens de navigation */}
        {/* ms-auto = pousse à droite (margin-start: auto) */}
        {/* d-flex align-items-center gap-3 = flex centré avec gap */}
        <Nav className="ms-auto d-flex align-items-center gap-3">
          {userName && <span className="text-light">{userName}</span>}
          {onLogout && (
            <Button variant="outline-light" size="sm" onClick={onLogout}>
              Déconnexion
            </Button>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
}
