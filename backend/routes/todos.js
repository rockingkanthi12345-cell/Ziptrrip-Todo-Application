// backend/routes/todos.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();
const DATA_FILE = path.join(__dirname, '../data/todos.json');

// Helper: read from file
function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return [];
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

// Helper: write to file
function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// GET /api/todos  — fetch all todos
router.get('/', (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// GET /api/todos/:id  — fetch single todo
router.get('/:id', (req, res) => {
  const todos = readTodos();
  const todo = todos.find(t => t.id === req.params.id);
  if (!todo) return res.status(404).json({ error: 'Todo not found' });
  res.json(todo);
});

// POST /api/todos  — create a todo
router.post('/', (req, res) => {
  const { title, description, priority, dueDate } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const newTodo = {
    id: uuidv4(),
    title,
    description: description || '',
    priority: priority || 'medium',
    dueDate: dueDate || null,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  const todos = readTodos();
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// PUT /api/todos/:id  — update a todo
router.put('/:id', (req, res) => {
  const todos = readTodos();
  const index = todos.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Todo not found' });

  todos[index] = { ...todos[index], ...req.body, id: todos[index].id };
  writeTodos(todos);
  res.json(todos[index]);
});

// DELETE /api/todos/:id  — delete a todo
router.delete('/:id', (req, res) => {
  const todos = readTodos();
  const filtered = todos.filter(t => t.id !== req.params.id);
  if (filtered.length === todos.length)
    return res.status(404).json({ error: 'Todo not found' });

  writeTodos(filtered);
  res.json({ message: 'Todo deleted successfully' });
});

// PATCH /api/todos/:id/toggle  — toggle complete/incomplete
router.patch('/:id/toggle', (req, res) => {
  const todos = readTodos();
  const index = todos.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Todo not found' });

  todos[index].completed = !todos[index].completed;
  writeTodos(todos);
  res.json(todos[index]);
});

module.exports = router;
