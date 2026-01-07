const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get student info by roll_no
router.get('/:roll_no', async (req, res) => {
  const { roll_no } = req.params;
  try {
    const result = await pool.query('SELECT roll_no, name, email FROM students WHERE roll_no = $1', [roll_no]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update student info (name, email, password)
router.put('/:roll_no', async (req, res) => {
  const { roll_no } = req.params;
  const { name, email, password } = req.body;
  const lowerEmail = email.toLowerCase();

  try {
    await pool.query(
      'UPDATE students SET name=$1, email=$2, password=$3 WHERE roll_no=$4',
      [name, lowerEmail, password, roll_no]
    );
    res.json({ message: 'Student updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete student account
router.delete('/:roll_no', async (req, res) => {
  const { roll_no } = req.params;
  try {
    await pool.query('DELETE FROM students WHERE roll_no = $1', [roll_no]);
    res.json({ message: 'Student account deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
