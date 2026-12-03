// CRUD endpoints for the "tasks" table.
// Every query uses parameters ($1, $2...) -> protects against SQL injection.
const express = require('express');
const pool = require('../db');

const router = express.Router();

// Validate that :id is a positive integer
function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({ error: 'Invalid id' });
    return null;
  }
  return id;
}

// READ all -> GET /api/tasks
router.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM tasks ORDER BY id DESC');
  res.json(rows);
});

// READ one -> GET /api/tasks/:id
router.get('/:id', async (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const { rows } = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

// CREATE -> POST /api/tasks
router.post('/', async (req, res) => {
  const { title, description } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const { rows } = await pool.query(
    'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
    [String(title).trim(), description || null]
  );
  res.status(201).json(rows[0]);
});

// UPDATE -> PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const { title, description, completed } = req.body || {};
  if (!title || !String(title).trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const { rows } = await pool.query(
    `UPDATE tasks
        SET title = $1, description = $2, completed = $3
      WHERE id = $4
  RETURNING *`,
    [String(title).trim(), description || null, Boolean(completed), id]
  );
  if (!rows.length) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

// DELETE -> DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;
  const { rowCount } = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
  if (!rowCount) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

module.exports = router;
