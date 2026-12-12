require("dotenv").config();
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 5,
  socketPath: process.env.DB_SOCKET || undefined,
});

function toTask(row) {
  return {
    id: row.id,
    title: row.title,
    completed: row.completed === 1,
    categoryId: row.categoryId,
  };
}

async function getTasks() {
  const [rows] = await pool.query(
    "SELECT id, title, completed, category_id AS categoryId FROM tasks ORDER BY id",
  );

  return rows.map(toTask);
}

async function addTask(title, categoryId) {
  const [result] = await pool.execute(
    "INSERT INTO tasks (title, category_id) VALUES (?, ?)",
    [title, categoryId],
  );

  return { id: result.insertId, title, completed: false, categoryId };
}

async function getCategories() {
  const [rows] = await pool.query(
    "SELECT id, name FROM categories ORDER BY id",
  );

  return rows;
}

async function toggleTask(id) {
  const [result] = await pool.execute(
    "UPDATE tasks SET completed = CASE WHEN completed = 1 THEN 0 ELSE 1 END WHERE id = ?",
    [id],
  );

  if (result.affectedRows === 0) {
    return null;
  }

  const [rows] = await pool.execute(
    "SELECT id, title, completed, category_id AS categoryId FROM tasks WHERE id = ?",
    [id],
  );

  return rows.length === 0 ? null : toTask(rows[0]);
}

async function removeTask(id) {
  const [result] = await pool.execute("DELETE FROM tasks WHERE id = ?", [id]);

  return result.affectedRows > 0;
}

module.exports = { getTasks, addTask, getCategories, toggleTask, removeTask };
