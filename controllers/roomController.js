const RoomModel = require('../models/roomModel');

class RoomController {
  static async getAllRoom(req, res) {
    try {
      const rooms = await RoomModel.getAll();
      res.status(200).json({
        success: true,
        message: 'Data ruangan berhasil diambil',
        data: rooms
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data ruangan',
        error: error.message
      });
    }
  }

  static async getRoomById(req, res) {
    try {
      const { id } = req.params;
      const room = await RoomModel.getById(id);

      if (!room) {
        return res.status(404).json({
          success: false,
          message: 'Room not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Data ruangan berhasil diambil',
        data: ruangan
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data ruangan',
        error: error.message
      });
    }
  }
}

module.exports = RoomController;