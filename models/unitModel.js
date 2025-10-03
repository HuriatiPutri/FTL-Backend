const { pool } = require('../config/database');

class UnitModel {
  static async getAll() {
    try {
      const [rows] = await pool.execute('SELECT * FROM unit ORDER BY id DESC');
      return rows;
    } catch (error) {
      throw error;
    }
  }

  // Mendapatkan unit berdasarkan ID
  static async getById(id) {
    try {
      const [rows] = await pool.execute('SELECT * FROM unit WHERE id = ?', [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Membuat unit baru
  static async create(data) {
    try {
      const { nama_unit, deskripsi } = data;
      const query = 'INSERT INTO unit (nama_unit, deskripsi) VALUES (?, ?)';
      const [result] = await pool.execute(query, [nama_unit, deskripsi]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  // Update unit
  static async update(id, data) {
    try {
      const { nama_unit, deskripsi } = data;
      const query = 'UPDATE unit SET nama_unit = ?, deskripsi = ? WHERE id = ?';
      const [result] = await pool.execute(query, [nama_unit, deskripsi, id]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  // Hapus unit
  static async delete(id) {
    try {
      const [result] = await pool.execute('DELETE FROM unit WHERE id = ?', [id]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = UnitModel;