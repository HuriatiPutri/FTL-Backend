const express = require('express');
const router = express.Router();
const RoomController = require('../controllers/roomController');

router.get('/', RoomController.getAllRoom); 

module.exports = router;