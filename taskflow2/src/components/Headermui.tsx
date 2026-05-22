// =============================================================
// HeaderMUI.tsx — Version Material UI du Header
// =============================================================
// Material UI fournit des composants React déjà stylés qui suivent
// le "Material Design" de Google. Au lieu d'écrire du CSS, on
// importe des composants tout faits.
//
// Avantages :
// - 0 fichier CSS écrit
// - Cohérence visuelle (tout est aligné, animé, accessible)
// - Composants intelligents (boutons avec ripple, focus visible...)
//
// Style : on utilise la prop `sx={{}}` pour personnaliser au besoin.
// `sx` est un système inspiré de styled-components/emotion.
// =============================================================

import { AppBar, Toolbar, Typography, IconButton, Button, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
  userName?: string;
  onLogout?: () => void;
}

export default function HeaderMUI({ title, onMenuClick, userName, onLogout }: HeaderProps) {
  return (
    // <AppBar> : barre de navigation MUI (équivalent <header>)
    // position="static" : ne reste pas collée en haut quand on scrolle
    // sx : surcharge du style par défaut (ici on met le vert de TaskFlow)
    <AppBar position="static" sx={{ backgroundColor: '#1B8C3E' }}>
      {/* <Toolbar> : conteneur flex horizontal qui aligne les éléments */}
      <Toolbar>
        {/* <IconButton> : bouton circulaire optimisé pour les icônes */}
        {/* edge="start" : compense la marge gauche pour s'aligner */}
        {/* color="inherit" : récupère la couleur du parent (blanc ici) */}
        <IconButton edge="start" color="inherit" onClick={onMenuClick}>
          <MenuIcon />
        </IconButton>

        {/* <Typography variant="h6"> : titre stylé selon le design Material */}
        {/* flexGrow: 1 → prend toute la place dispo, pousse le reste à droite */}
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
          {title}
        </Typography>

        {/* <Box> : équivalent <div> mais avec accès direct aux props sx */}
        {/* gap: 2 → 16px d'espace entre enfants (1 unité MUI = 8px) */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {userName && <Typography variant="body2">{userName}</Typography>}
          {onLogout && (
            // <Button variant="outlined"> : bouton avec contour
            <Button
              color="inherit"
              variant="outlined"
              sx={{ borderColor: 'rgba(255,255,255,0.3)' }}
              onClick={onLogout}
            >
              Déconnexion
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
