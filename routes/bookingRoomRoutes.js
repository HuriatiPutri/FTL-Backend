const express = require('express');
const BookingRoomController = require('../controllers/bookingRoomController');

const router = express.Router();

// Routes untuk booking room
router.get('/', BookingRoomController.getAllData);
router.get('/:id', BookingRoomController.getDataById);
router.post('/', BookingRoomController.createData);
router.put('/:id', BookingRoomController.updateData);
router.delete('/:id', BookingRoomController.deleteData);

module.exports = router;