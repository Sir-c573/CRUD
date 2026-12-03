import { useEffect, useState } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api';

const emptyForm = { title: '', description: '' };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // READ
  const load = async () => {
    try {
      setError('');
      setTasks(await getTasks());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // CREATE or UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required');
    try {
      if (editingId) {
        const current = tasks.find((t) => t.id === editingId);
        await updateTask(editingId, { ...current, ...form });
      } else {
        await createTask(form);
      }
      cancelEdit();
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setForm({ title: task.title, description: task.description || '' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  // UPDATE (toggle completed)
  const toggle = async (task) => {
    try {
      await updateTask(task.id, { ...task, completed: !task.completed });
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  // DELETE
  const remove = async (id) => {
    try {
      await deleteTask(id);
      if (editingId === id) cancelEdit();
      load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="container">
      <h1>Tasks</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          placeholder="Title *"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
        {editingId && (
          <button type="button" className="secondary" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}
      {!loading && tasks.length === 0 && <p className="muted">No tasks yet.</p>}

      <ul className="list">
        {tasks.map((t) => (
          <li key={t.id} className={editingId === t.id ? 'editing' : ''}>
            <input type="checkbox" checked={t.completed} onChange={() => toggle(t)} />
            <div className="text">
              <span className={t.completed ? 'done' : ''}>{t.title}</span>
              {t.description && <small>{t.description}</small>}
            </div>
            <button className="secondary" onClick={() => startEdit(t)}>Edit</button>
            <button className="danger" onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
