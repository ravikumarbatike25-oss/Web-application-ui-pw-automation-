const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const messages = [];
const users = new Set(['Alice', 'Bob']);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/login', (req, res) => {
  const username = String(req.body.username || '').trim();
  if (!users.has(username)) return res.status(400).json({ error: 'Use Alice or Bob' });
  res.cookie('chatUser', username, { httpOnly: false, sameSite: 'lax' });
  res.json({ username });
});

app.get('/api/messages', (req, res) => res.json(messages));

app.post('/api/messages', (req, res) => {
  const username = String(req.body.username || '').trim();
  const text = String(req.body.text || '').trim();
  if (!users.has(username) || !text) return res.status(400).json({ error: 'Invalid message' });
  const message = { id: messages.length + 1, username, text, time: new Date().toISOString() };
  messages.push(message);
  res.status(201).json(message);
});

app.listen(PORT, () => console.log(`Chat app running at http://localhost:${PORT}`));
