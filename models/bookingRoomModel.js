const { pool } = require('../config/database');

class BookingRoomModel {
  static async getAll() {
    try {
      const query = `
        SELECT 
          br.*,
          u.name as unit_name,
          r.name as room_name
        FROM booking_room br
        LEFT JOIN unit u ON br.unit_id = u.id
        LEFT JOIN room r ON br.room_id = r.id
        ORDER BY br.id DESC
      `;
      const [rows] = await pool.execute(query);
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const query = `
        SELECT 
          br.*,
          u.nama_unit,
          r.nama_ruangan,
          r.lokasi,
          r.kapasitas as room_capacity
        FROM booking_room br
        LEFT JOIN unit u ON br.unit_id = u.id
        LEFT JOIN ruangan r ON br.room_id = r.id
        WHERE br.id = ?
      `;
      const [rows] = await pool.execute(query, [id]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(data) {
    try {
      const { unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption, consumption_nominal } = data;
      const query = `
        INSERT INTO booking_room (unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption, consumption_nominal)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const [result] = await pool.execute(query, [unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption, consumption_nominal]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, data) {
    try {
      const { unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption } = data;
      const query = `
        UPDATE booking_room 
        SET unit_id = ?, room_id = ?, capacities = ?, date = ?, start_at = ?, end_at = ?, quantity = ?, consumption = ?
        WHERE id = ?
      `;
      const [result] = await pool.execute(query, [unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption, id]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute('DELETE FROM booking_room WHERE id = ?', [id]);
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async checkScheduleConflict(room_id, date, start_at, end_at, excludeId = null) {
    try {
      let query = `
        SELECT * FROM booking_room 
        WHERE room_id = ? AND date = ? 
        AND ((start_at <= ? AND end_at > ?) OR (start_at < ? AND end_at >= ?) OR (start_at >= ? AND end_at <= ?))
      `;
      let params = [room_id, date, start_at, start_at, end_at, end_at, start_at, end_at];

      if (excludeId) {
        query += ' AND id != ?';
        params.push(excludeId);
      }

      const [rows] = await pool.execute(query, params);
      return rows.length > 0;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = BookingRoomModel;