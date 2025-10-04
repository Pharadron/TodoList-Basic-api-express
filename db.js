import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

export const pool = mysql.createPool({
  host: process.env.localhost || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.root || 'root',
  password: process.env.password || '1234',
  database: process.env.todo_app || 'todo_app',
  waitForConnections: true,
  connectionLimit: 10,
});
