const express = require('express');
const router = express.Router();
const pool = require('../db');

// Get all enrollments for a student
router.get('/:studentRollNo', async (req, res) => {
  const { studentRollNo } = req.params;
  try {
    const result = await pool.query(
      `SELECT subject_name FROM enrollments WHERE student_roll_no = $1`,
      [studentRollNo]
    );
    res.json(result.rows.map(r => r.subject_name));
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Enroll / update subjects for a student
router.post('/:studentRollNo', async (req, res) => {
  const { studentRollNo } = req.params;
  const { subjects } = req.body; // array of subject names

  try {
    // Delete old enrollments for student
    await pool.query('DELETE FROM enrollments WHERE student_roll_no = $1', [studentRollNo]);

    // Insert new enrollments
    for (const subject of subjects) {
      await pool.query(
        'INSERT INTO enrollments (student_roll_no, subject_name) VALUES ($1, $2)',
        [studentRollNo, subject]
      );
    }
    res.json({ message: 'Enrollments updated' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
