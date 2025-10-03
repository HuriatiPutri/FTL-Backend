const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { testConnection } = require('./config/database');
const ruanganRoutes = require('./routes/roomRoutes');
const bookingRoomRoutes = require('./routes/bookingRoomRoutes');
const unitRoutes = require('./routes/unitRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/ruangan', ruanganRoutes);
app.use('/api/booking-room', bookingRoomRoutes);
app.use('/api/unit', unitRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'API CRUD Ruangan - Server berjalan dengan baik!',
    version: '1.0.0',
    endpoints: {
      // Ruangan endpoints
      'GET /api/ruangan': 'Mendapatkan semua ruangan',
      'GET /api/ruangan/:id': 'Mendapatkan ruangan berdasarkan ID',
      'POST /api/ruangan': 'Menambah ruangan baru',
      'PUT /api/ruangan/:id': 'Memperbarui ruangan',
      'DELETE /api/ruangan/:id': 'Menghapus ruangan',
      'GET /api/ruangan/search?nama=': 'Mencari ruangan berdasarkan nama',
      'GET /api/ruangan/status/:status': 'Mendapatkan ruangan berdasarkan status',
      
      // Booking Room endpoints
      'GET /api/booking-room': 'Mendapatkan semua booking ruangan',
      'GET /api/booking-room/:id': 'Mendapatkan booking berdasarkan ID',
      'POST /api/booking-room': 'Menambah booking ruangan baru',
      'PUT /api/booking-room/:id': 'Memperbarui booking ruangan',
      'DELETE /api/booking-room/:id': 'Menghapus booking ruangan',
      
      // Unit endpoints
      'GET /api/unit': 'Mendapatkan semua unit',
      'GET /api/unit/:id': 'Mendapatkan unit berdasarkan ID',
      'POST /api/unit': 'Menambah unit baru',
      'PUT /api/unit/:id': 'Memperbarui unit',
      'DELETE /api/unit/:id': 'Menghapus unit'
    }
  });
});

app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan pada server',
    error: err.message
  });
});

app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

app.listen(PORT, async () => {
  console.log(`Server berjalan pada port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}`);
  
  await testConnection();
});

module.exports = app;