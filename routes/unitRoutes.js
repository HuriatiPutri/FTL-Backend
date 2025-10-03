const express = require('express');
const UnitController = require('../controllers/unitController');

const router = express.Router();

router.get('/', UnitController.getAllData);

module.exports = router;