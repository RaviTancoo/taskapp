const express = require('express');
const validateTask = require('./lib/validateTask');
const { version } = require('./package.json');

const app = express();
app.use(express.json());

const tasks = [];
let nextId = 1;

app.get('/', (req, res) => {
  res.send(`<h1>TaskApp v${version}</h1><p>Release 1.1.0 deployed automatically with GitHub Actions.</p>`);
});

app.get('/health', (req, res) => {
  res.json({ status: 'up', version, uptime: Math.round(process.uptime()) });
});

app.get('/api/tasks', (req, res) => res.json(tasks));

app.get('/api/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

app.post('/api/tasks', (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const task = { id: nextId++, title: req.body.title.trim(), done: false };
  tasks.push(task);
  res.status(201).json(task);
});

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Something went wrong' });
});

module.exports = app;