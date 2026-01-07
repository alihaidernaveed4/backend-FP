const express = require('express');
const router = express.Router();
const pool = require('../db');

// Hardcoded admin credentials
const ADMIN_EMAIL = 'admin@example.com';
const ADMIN_PASSWORD = 'admin123';

// Student Signup
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const lowerEmail = email.toLowerCase();

  try {
    const existingUser = await pool.query('SELECT * FROM students WHERE email = $1', [lowerEmail]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    await pool.query(
      'INSERT INTO students (name, email, password) VALUES ($1, $2, $3)',
      [name, lowerEmail, password]
    );

    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    console.error('Signup error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login route (Admin + Student)
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const lowerEmail = email.toLowerCase();

  // Admin check
  if (lowerEmail === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ role: 'admin' });
  }

  // Student check
  try {
    const result = await pool.query('SELECT roll_no, name, email, password FROM students WHERE email = $1', [lowerEmail]);

    if (result.rows.length === 0 || result.rows[0].password !== password) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const student = result.rows[0];
    res.json({
      role: 'student',
      student: {
        roll_no: student.roll_no,
        name: student.name,
        email: student.email,
      },
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
