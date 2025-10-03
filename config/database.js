const mysql = require('mysql2/promise');
require('dotenv').config();

// Konfigurasi koneksi database
const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
};

// Membuat connection pool untuk performa yang lebih baik
const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Fungsi untuk menguji koneksi database
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('Koneksi ke database MySQL berhasil!');
    connection.release();
  } catch (error) {
    console.error('Gagal terhubung ke database:', error.message);
  }
};

module.exports = { pool, testConnection };