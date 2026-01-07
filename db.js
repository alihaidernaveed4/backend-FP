const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "student_crud",
  password: "abcd1234",
  port: 5432,
});

module.exports = pool;