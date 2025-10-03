const UnitModel = require('../models/unitModel');

class UnitController {
  static async getAllData(req, res) {
    try {
      const units = await UnitModel.getAll();
      res.status(200).json({
        success: true,
        message: 'Data unit berhasil diambil',
        data: units
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Gagal mengambil data unit',
        error: error.message
      });
    }
  }
}

module.exports = UnitController;