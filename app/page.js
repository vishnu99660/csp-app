'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch('/api/tasks');
    const data = await res.json();
    setTasks(Array.isArray(data) ? data : []);
  }

  async function addTask(e) {
    e.preventDefault();
    const t = title.trim();
    if (!t) return;
    setLoading(true);
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: t }),
    });
    setLoading(false);
    if (res.ok) {
      setTitle('');
      load();
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to add task');
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <main className="min-h-screen p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">CSP Project — Task Tracker</h1>

      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="New task..."
          className="flex-1 border rounded px-3 py-2"
        />
        <button disabled={loading} className="border rounded px-4 py-2">
          {loading ? 'Adding...' : 'Add'}
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map(t => (
          <li key={t.id} className="border rounded px-3 py-2">{t.title}</li>
        ))}
        {tasks.length === 0 && <li className="text-sm text-gray-500">No tasks yet.</li>}
      </ul>
    </main>
  );
}
