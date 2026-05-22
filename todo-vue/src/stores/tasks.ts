import { defineStore } from 'pinia'; 
import { ref } from 'vue'; 
  
interface Task { id: string; title: string; done: boolean; } 
  
export const useTaskStore = defineStore('tasks', () => { 
  const tasks = ref<Task[]>([]); 
  const loading = ref(true); 
  const error = ref<string | null>(null); 
  
  async function fetchTasks() { 
    try { 
      const res = await fetch('http://localhost:4000/tasks'); 
      if (!res.ok) throw new Error(`HTTP ${res.status}`); 
      tasks.value = await res.json(); 
    } catch (err) { 
      error.value = `Erreur chargement: ${(err as Error).message}`; 
    } finally { loading.value = false; } 
  } 
  
  async function addTask(title: string) { 
    try { 
      const res = await fetch('http://localhost:4000/tasks', { 
        method: 'POST', headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ title, done: false }), 
      }); 
      if (!res.ok) throw new Error('Erreur de création'); 
      const task = await res.json(); 
      tasks.value.push(task); 
      return task; 
    } catch { 
      error.value = 'Erreur création tâche'; 
    } 
  } 
  
  async function deleteTask(id: string) { 
    await fetch('http://localhost:4000/tasks/' + id, { method: 'DELETE' }); 
    tasks.value = tasks.value.filter(t => t.id !== id); 
  } 
  
  async function toggleTask(task: Task) { 
    const res = await fetch('http://localhost:4000/tasks/' + task.id, { 
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify({ ...task, done: !task.done }), 
    }); 
    const data = await res.json(); 
    const i = tasks.value.findIndex(t => t.id === data.id); 
    tasks.value[i] = data; 
  } 
  
  return { tasks, loading, error, fetchTasks, addTask, deleteTask, toggleTask }; 
}); 