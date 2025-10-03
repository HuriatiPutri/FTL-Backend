const BookingRoomModel = require('../models/bookingRoomModel');

class BookingRoomController {
  static async getAllData(req, res) {
    try {
      const bookings = await BookingRoomModel.getAll();
      res.status(200).json({
        success: true,
        message: 'Data booking ruangan berhasil diambil',
        data: bookings
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data booking ruangan',
        error: error.message
      });
    }
  }

  static async getDataById(req, res) {
    try {
      const { id } = req.params;
      const booking = await BookingRoomModel.getById(id);
      
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Data booking tidak ditemukan'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Data booking berhasil diambil',
        data: booking
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data booking',
        error: error.message
      });
    }
  }

  static async createData(req, res) {
    try {
      const { unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption, consumption_nominal } = req.body;
      
      if (!unit_id || !room_id || !capacities || !date || !start_at || !end_at) {
        return res.status(400).json({
          success: false,
          message: 'Semua field wajib diisi (unit_id, room_id, capacities, date, start_at, end_at)'
        });
      }

      const hasConflict = await BookingRoomModel.checkScheduleConflict(room_id, date, start_at, end_at);
      if (hasConflict) {
        return res.status(409).json({
          success: false,
          message: 'Jadwal bertabrakan dengan booking yang sudah ada'
        });
      }

      const result = await BookingRoomModel.create({ 
        unit_id, 
        room_id, 
        capacities, 
        date, 
        start_at, 
        end_at, 
        quantity: quantity || 1, 
        consumption,
        consumption_nominal
      });

      res.status(201).json({
        success: true,
        message: 'Data booking ruangan berhasil ditambahkan',
        data: { 
          id: result.insertId, 
          unit_id, 
          room_id, 
          capacities, 
          date, 
          start_at, 
          end_at, 
          quantity: quantity || 1, 
          consumption,
          consumption_nominal
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal menambahkan data booking ruangan',
        error: error.message
      });
    }
  }

  static async updateData(req, res) {
    try {
      const { id } = req.params;
      const { unit_id, room_id, capacities, date, start_at, end_at, quantity, consumption } = req.body;

      const existingBooking = await BookingRoomModel.getById(id);
      if (!existingBooking) {
        return res.status(404).json({
          success: false,
          message: 'Data booking tidak ditemukan'
        });
      }

      if (!unit_id || !room_id || !capacities || !date || !start_at || !end_at) {
        return res.status(400).json({
          success: false,
          message: 'Semua field wajib diisi (unit_id, room_id, capacities, date, start_at, end_at)'
        });
      }

      const hasConflict = await BookingRoomModel.checkScheduleConflict(room_id, date, start_at, end_at, id);
      if (hasConflict) {
        return res.status(409).json({
          success: false,
          message: 'Jadwal bertabrakan dengan booking yang sudah ada'
        });
      }

      const result = await BookingRoomModel.update(id, { 
        unit_id, 
        room_id, 
        capacities, 
        date, 
        start_at, 
        end_at, 
        quantity: quantity || 1, 
        consumption 
      });

      res.status(200).json({
        success: true,
        message: 'Data booking ruangan berhasil diperbarui',
        data: { 
          id, 
          unit_id, 
          room_id, 
          capacities, 
          date, 
          start_at, 
          end_at, 
          quantity: quantity || 1, 
          consumption 
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal memperbarui data booking ruangan',
        error: error.message
      });
    }
  }

  static async deleteData(req, res) {
    try {
      const { id } = req.params;

      const existingBooking = await BookingRoomModel.getById(id);
      if (!existingBooking) {
        return res.status(404).json({
          success: false,
          message: 'Data booking tidak ditemukan'
        });
      }

      await BookingRoomModel.delete(id);

      res.status(200).json({
        success: true,
        message: 'Data booking ruangan berhasil dihapus'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal menghapus data booking ruangan',
        error: error.message
      });
    }
  }
}

module.exports = BookingRoomController;