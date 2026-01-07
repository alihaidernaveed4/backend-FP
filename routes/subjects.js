const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all subjects
router.get('/', async (req, res) => {
  try {
    const subjects = await pool.query('SELECT * FROM subjects ORDER BY subject_name');
    res.json(subjects.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new subject (Admin)
router.post('/', async (req, res) => {
  const { subject_name } = req.body;
  try {
    await pool.query('INSERT INTO subjects (subject_name) VALUES ($1)', [subject_name]);
    res.json({ message: 'Subject added' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update subject (Admin)
router.put('/:oldName', async (req, res) => {
  const { oldName } = req.params;
  const { newName } = req.body;
  try {
    await pool.query('UPDATE subjects SET subject_name=$1 WHERE subject_name=$2', [newName, oldName]);
    res.json({ message: 'Subject updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete subject (Admin)
router.delete('/:subject_name', async (req, res) => {
  const { subject_name } = req.params;
  try {
    await pool.query('DELETE FROM subjects WHERE subject_name=$1', [subject_name]);
    res.json({ message: 'Subject deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
