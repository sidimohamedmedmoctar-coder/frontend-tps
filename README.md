# 📚 Frontend TPs — React, Next.js & Vue.js

Regroupement des travaux pratiques du module **Dev Front End** (2025-2026).  
Cinq projets progressifs couvrant les fondamentaux et les notions avancées de **React.js** (TP1 → TP5), **Next.js** (TP1 & TP2) et **Vue.js**.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js-3-4FC08D?style=flat-square&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764ABC?style=flat-square&logo=redux&logoColor=white)
![Material UI](https://img.shields.io/badge/Material_UI-9-007FFF?style=flat-square&logo=mui&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

---

## Table des matières

- [taskflow — React TP1](#-taskflow--react-tp1)
- [taskflow2 — React TP2, TP3 & TP4](#-taskflow2--react-tp2-tp3--tp4)
- [taskflow3 — React TP5](#-taskflow3--react-tp5)
- [taskflow-next — Next.js TP1 & TP2](#-taskflow-next--nextjs-tp1--tp2)
- [todo-vue — Vue.js TP](#-todo-vue--vuejs-tp)
- [Technologies utilisées](#️-technologies-utilisées)
- [Structure du projet](#-structure-du-projet)
- [Auteur](#-auteur)

---

## 📁 taskflow — React TP1

Projet React fondamental : mise en place de l'environnement de développement, création de composants, gestion d'état et communication avec un backend mock.

### TP1 React

- Initialisation du projet avec **Vite + React + TypeScript**
- Mise en place d'un backend mock avec **json-server**
- Création de composants et passage de données via **Props**
- Gestion de l'état local avec **useState**
- Effets de bord avec **useEffect** et récupération de données avec **Fetch API**

### Dépendances principales

| Package | Version |
|---------|---------|
| `react` | ^19.2.0 |
| `react-dom` | ^19.2.0 |
| `react-router-dom` | ^7.13.2 |
| `axios` | ^1.13.6 |
| `vite` | ^8.0.0 |

### Lancement

```bash
# Installer les dépendances
npm install

# Démarrer le backend mock (json-server requis globalement ou via npx)
npx json-server --watch db.json --port 3001

# Dans un autre terminal — démarrer le serveur de développement
npm run dev
```

> **Frontend** → http://localhost:5173  
> **Backend mock** → http://localhost:3001

---

## 📁 taskflow2 — React TP2, TP3 & TP4

Extension progressive de TaskFlow : authentification complète (TP2), intégration d'Axios et de nouvelles pages (TP3), puis refonte UI avec Material UI et Bootstrap (TP4).

### TP2 React

- Ajout des utilisateurs (`users`) dans le backend json-server
- Gestion de l'authentification avec un **Auth Reducer**
- Mise en place d'un **Auth Context & Provider** (React Context API)
- Page Login avec **formulaire contrôlé**
- Mise en place d'un **Protected Layout**
- Header avec affichage du user connecté et bouton **Logout**
- Hook **useLayoutEffect**

### TP3 React

- Installation et configuration d'une **instance Axios** centralisée
- Implémentation d'une **ProtectedRoute**
- Migration du Login vers Axios + redirection automatique
- Création d'un **Dashboard** complet
- Page **ProjectDetail**
- Configuration des routes de l'application
- **NavLink** actif dans la Sidebar
- Composant **ProjectForm** réutilisable
- Gestion des erreurs et des états de chargement (`loading` / `error`)

### TP4 React

- Header avec **Material UI**
- Page Login avec **Material UI**
- Header avec **Bootstrap**
- Page Login avec **Bootstrap**

### Dépendances principales

| Package | Version |
|---------|---------|
| `react` | ^19.2.0 |
| `react-router-dom` | ^7.13.2 |
| `axios` | ^1.13.6 |
| `@mui/material` | ^9.0.0 |
| `@mui/icons-material` | ^9.0.0 |
| `@emotion/react` | ^11.14.0 |
| `@emotion/styled` | ^11.14.1 |
| `bootstrap` | ^5.3.8 |
| `react-bootstrap` | ^2.10.10 |

### Lancement

```bash
npm install

# Démarrer le backend mock (reprend la base de taskflow ou nouveau db.json)
npx json-server --watch db.json --port 3001

npm run dev
```

> **Frontend** → http://localhost:5173  
> **Backend mock** → http://localhost:3001

---

## 📁 taskflow3 — React TP5

Nouveau projet dédié aux notions avancées : sécurité, authentification JWT, migration vers Redux Toolkit et optimisation des performances.

### TP5 React

- Sécurité **XSS** dans TaskFlow — sanitisation des entrées
- **Authentification JWT simulée**
- Migration de l'auth vers **Redux Toolkit** (`createSlice`, `configureStore`)
- Performance : **React.memo** & **useCallback**
- Custom Hook **useProjects**
- Analyse des performances avec **React Profiler**

### Dépendances principales

| Package | Version |
|---------|---------|
| `react` | ^19.2.0 |
| `react-router-dom` | ^7.13.2 |
| `axios` | ^1.13.6 |
| `@reduxjs/toolkit` | ^2.11.2 |
| `react-redux` | ^9.2.0 |

### Lancement

```bash
npm install

# Démarrer le backend mock
npx json-server --watch db.json --port 3001

npm run dev
```

> **Frontend** → http://localhost:5173  
> **Backend mock** → http://localhost:3001

---

## 📁 taskflow-next — Next.js TP1 & TP2

Réécriture de TaskFlow avec Next.js pour explorer le rendu côté serveur, les Server Components, les Server Actions et la gestion de l'authentification par cookies.

### TP1 Next.js

- Création du projet **Next.js** (App Router)
- **Routing par dossiers** (file-based routing)
- Layout global avec Header
- **Server Component** — fetch de données sans `useEffect`
- **Client Component** — page Login avec directive `'use client'`

### TP2 Next.js

- **Server Action** — ajouter un projet
- **Server Actions** — renommer et supprimer un projet
- **API Routes** — backend intégré (`/api/...`)
- Authentification par **cookies** (côté serveur)
- **Middleware** Next.js — protection des routes
- Logout + affichage du user connecté

### Dépendances principales

| Package | Version |
|---------|---------|
| `next` | 16.2.4 |
| `react` | 19.2.4 |
| `react-dom` | 19.2.4 |
| `typescript` | ^5 |

### Lancement

```bash
npm install
npm run dev
```

> **Frontend** → http://localhost:3000

---

## 📁 todo-vue — Vue.js TP

Application de gestion de tâches construite avec Vue 3, illustrant les bases du framework : composants, routing et state management avec Pinia.

### TP Vue.js

- Création du projet avec **Vite + Vue 3 + TypeScript**
- Composant **TodoList** complet
- Composant **TodoItem** isolé et réutilisable
- Navigation entre pages avec **Vue Router** v5
- State management global avec **Pinia**

### Dépendances principales

| Package | Version |
|---------|---------|
| `vue` | beta |
| `vue-router` | ^5.0.4 |
| `pinia` | ^3.0.4 |
| `vite` | ^8.0.8 |
| `json-server` | ^0.17.3 |

### Lancement

```bash
npm install

# Terminal 1 — démarrer le backend mock
npm run backend

# Terminal 2 — démarrer le serveur de développement
npm run dev
```

> **Frontend** → http://localhost:5173  
> **Backend mock** → http://localhost:4000

---

## 🛠️ Technologies utilisées

| Technologie | Rôle | Projets |
|-------------|------|---------|
| **React 19** | UI framework | taskflow, taskflow2, taskflow3 |
| **Next.js 16** | Framework SSR / App Router | taskflow-next |
| **Vue 3** | UI framework progressif | todo-vue |
| **TypeScript 5** | Typage statique | Tous |
| **Vite 8** | Bundler & serveur de développement | taskflow, taskflow2, taskflow3, todo-vue |
| **React Router DOM v7** | Routing SPA côté client | taskflow, taskflow2, taskflow3 |
| **Axios** | Client HTTP | taskflow, taskflow2, taskflow3 |
| **Redux Toolkit v2** | State management global | taskflow3 |
| **React Context API** | State management léger | taskflow2 |
| **Material UI v9** | Bibliothèque de composants UI | taskflow2 (TP4) |
| **Bootstrap v5** | Framework CSS | taskflow2 (TP4) |
| **Pinia** | State management Vue | todo-vue |
| **Vue Router v5** | Routing Vue | todo-vue |
| **json-server** | Backend mock REST | taskflow, todo-vue |

---

## 📂 Structure du projet

```
frontend-tps/
├── taskflow/                   # React TP1 — Fondamentaux React
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── taskflow2/                  # React TP2-3-4 — Auth, Axios & UI Libraries
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── taskflow3/                  # React TP5 — Redux Toolkit, Perf & Sécurité
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── taskflow-next/              # Next.js TP1-2 — SSR, Server Actions & Middleware
│   ├── app/
│   ├── public/
│   ├── package.json
│   └── next.config.ts
└── todo-vue/                   # Vue.js TP — Vue 3, Pinia & Vue Router
    ├── src/
    ├── public/
    ├── db.json
    ├── package.json
    └── vite.config.ts
```

---

## 👤 Auteur

| Champ | Valeur |
|-------|--------|
| **Nom** | Mohamed Mahmoud Sid Mhamed |
| **Groupe** | 4DSIM G1 |
| **Année universitaire** | 2025-2026 |
| **Module** | Dev Front End |
| **Encadrant** | Mme Naji |
