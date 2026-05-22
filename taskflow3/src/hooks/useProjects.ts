// =============================================================
// useProjects.ts — Custom Hook pour la logique CRUD des projets
// =============================================================
// Un CUSTOM HOOK est une fonction JS qui :
// 1. Commence par "use" (convention obligatoire)
// 2. Peut appeler d'autres hooks (useState, useEffect...)
// 3. Retourne ce qu'on veut (state, fonctions, dérivés)
//
// AVANTAGES :
// - Sépare la LOGIQUE des composants (Dashboard reste lisible)
// - RÉUTILISABLE : on peut l'appeler dans plusieurs composants
// - Plus facile à TESTER (logique isolée)
// - Suit le principe de "Separation of Concerns"
// =============================================================

import { useState, useEffect } from 'react';
import axios from 'axios';
import api from '../api/axios';

interface Project { id: string; name: string; color: string; }
interface Column { id: string; title: string; tasks: string[]; }

export default function useProjects() {
  // États encapsulés dans le hook (le composant n'a plus besoin de les gérer)
  const [projects, setProjects] = useState<Project[]>([]);
  const [columns, setColumns] = useState<Column[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Helper pour formatter les erreurs Axios
  function handleAxiosError(err: unknown): string {
    if (axios.isAxiosError(err)) {
      return err.response?.data?.message || `Erreur ${err.response?.status ?? 'réseau'}`;
    }
    return 'Erreur inconnue';
  }

  // ===== GET — chargement initial =====
  useEffect(() => {
    async function fetchData() {
      try {
        const [projRes, colRes] = await Promise.all([
          api.get('/projects'),
          api.get('/columns'),
        ]);
        setProjects(projRes.data);
        setColumns(colRes.data);
      } catch (err) {
        setError(handleAxiosError(err));
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // ===== POST =====
  async function addProject(name: string, color: string) {
    setError(null);
    try {
      const { data } = await api.post('/projects', { name, color });
      setProjects(prev => [...prev, data]);
    } catch (err) {
      setError(handleAxiosError(err));
    }
  }

  // ===== PUT =====
  async function renameProject(project: Project) {
    const newName = prompt('Nouveau nom :', project.name);
    if (!newName || newName.trim() === '' || newName === project.name) return;

    setError(null);
    try {
      const { data } = await api.put(`/projects/${project.id}`, {
        ...project,
        name: newName,
      });
      setProjects(prev => prev.map(p => p.id === data.id ? data : p));
    } catch (err) {
      setError(handleAxiosError(err));
    }
  }

  // ===== DELETE =====
  async function deleteProject(id: string) {
    if (!confirm('Êtes-vous sûr ?')) return;

    setError(null);
    try {
      await api.delete(`/projects/${id}`);
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(handleAxiosError(err));
    }
  }

  // Le hook retourne TOUT ce dont le composant a besoin :
  // - les données (projects, columns)
  // - les états (loading, error)
  // - les actions (addProject, renameProject, deleteProject)
  return {
    projects,
    columns,
    loading,
    error,
    addProject,
    renameProject,
    deleteProject,
  };
}