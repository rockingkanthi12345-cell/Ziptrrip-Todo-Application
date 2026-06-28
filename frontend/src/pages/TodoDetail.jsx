// frontend/src/pages/TodoDetail.jsx
import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const API = 'http://localhost:5000/api/todos';

export default function TodoDetail() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');   // reads ?id= from URL
  const [todo, setTodo] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) { navigate('/'); return; }
    fetch(`${API}/${id}`)
      .then(r => r.json())
      .then(data => {
        setTodo(data);
        setEditTitle(data.title);
        setEditDesc(data.description);
      });
  }, [id]);

  async function saveEdit() {
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: editTitle, description: editDesc }),
    });
    setTodo(prev => ({ ...prev, title: editTitle, description: editDesc }));
    setEditing(false);
  }

  if (!todo) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: 600, margin: '40px auto', padding: 24, fontFamily: 'Arial' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: 20 }}>← Back to List</button>

      {editing ? (
        <div>
          <input value={editTitle} onChange={e => setEditTitle(e.target.value)}
            style={{ width: '100%', padding: 8, fontSize: 20 }} />
          <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)}
            style={{ width: '100%', padding: 8, marginTop: 8 }} rows={4} />
          <button onClick={saveEdit} style={{ marginTop: 8 }}>Save</button>
          <button onClick={() => setEditing(false)} style={{ marginLeft: 8 }}>Cancel</button>
        </div>
      ) : (
        <div>
          <h1 style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
            {todo.title}
          </h1>
          <p>{todo.description || 'No description provided.'}</p>
          <p><strong>Status:</strong> {todo.completed ? '✅ Completed' : '⏳ Pending'}</p>
          <p><strong>Priority:</strong> {todo.priority}</p>
          {todo.dueDate && <p><strong>Due Date:</strong> {todo.dueDate}</p>}
          <p><strong>Created:</strong> {new Date(todo.createdAt).toLocaleString()}</p>
          <button onClick={() => setEditing(true)} style={{ marginTop: 16 }}>Edit</button>
        </div>
      )}
    </div>
  );
}
