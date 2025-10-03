const { pool } = require('../config/database');

class RoomModel {
  // Mendapatkan semua data ruangan
  static async getAll() {
    try {
      const [rows] = await pool.execute('SELECT * FROM room ORDER BY id DESC');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Mendapatkan ruangan berdasarkan ID
  static async getById(id) {
    try {
      const [rows] = await pool.execute('SELECT * FROM room WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = RoomModel;