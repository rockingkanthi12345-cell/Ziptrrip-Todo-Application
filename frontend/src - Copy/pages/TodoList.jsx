// frontend/src/pages/TodoList.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API = 'http://localhost:5000/api/todos';

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [filter, setFilter] = useState('all');  // all | active | completed
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => { fetchTodos(); }, []);

  async function fetchTodos() {
    const res = await fetch(API);
    const data = await res.json();
    setTodos(data);
  }

  async function addTodo(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, description, priority, dueDate }),
    });
    setTitle(''); setDescription(''); setDueDate('');
    fetchTodos();
  }

  async function toggleTodo(id) {
    await fetch(`${API}/${id}/toggle`, { method: 'PATCH' });
    fetchTodos();
  }

  async function deleteTodo(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    fetchTodos();
  }

  const filtered = todos
    .filter(t => filter === 'all' ? true : filter === 'active' ? !t.completed : t.completed)
    .filter(t => t.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: 24, fontFamily: 'Arial' }}>
      <h1>My Todo List</h1>

      {/* Add Todo Form */}
      <form onSubmit={addTodo} style={{ marginBottom: 24 }}>
        <input value={title} onChange={e => setTitle(e.target.value)}
          placeholder="Todo title..." required style={{ width: '100%', padding: 8 }} />
        <textarea value={description} onChange={e => setDescription(e.target.value)}
          placeholder="Description (optional)" style={{ width: '100%', padding: 8, marginTop: 8 }} />
        <select value={priority} onChange={e => setPriority(e.target.value)} style={{ marginTop: 8 }}>
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
          style={{ marginLeft: 8 }} />
        <button type="submit" style={{ marginTop: 8, padding: '8px 16px' }}>Add Todo</button>
      </form>

      {/* Search */}
      <input value={search} onChange={e => setSearch(e.target.value)}
        placeholder="Search todos..." style={{ width: '100%', padding: 8, marginBottom: 8 }} />

      {/* Filter tabs */}
      <div>
        {['all', 'active', 'completed'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ marginRight: 8, fontWeight: filter === f ? 'bold' : 'normal' }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Todo items */}
      {filtered.length === 0 && <p>No todos found.</p>}
      {filtered.map(todo => (
        <div key={todo.id} style={{ display: 'flex', alignItems: 'center',
          padding: 12, borderBottom: '1px solid #eee', marginTop: 8 }}>
          <input type="checkbox" checked={todo.completed}
            onChange={() => toggleTodo(todo.id)} style={{ marginRight: 12 }} />
          <span style={{ flex: 1, textDecoration: todo.completed ? 'line-through' : 'none',
            cursor: 'pointer', color: todo.priority === 'high' ? 'red' : 'inherit' }}
            onClick={() => navigate(`/todo?id=${todo.id}`)}>
            {todo.title}
            {todo.dueDate && <small style={{ marginLeft: 8, color: '#888' }}>Due: {todo.dueDate}</small>}
          </span>
          <button onClick={() => deleteTodo(todo.id)} style={{ marginLeft: 8, color: 'red' }}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
