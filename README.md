# Project CRUD Data Ruangan

Project ini adalah backend API untuk mengelola data ruangan menggunakan Express.js dan MySQL.

## Fitur

- ✅ CRUD (Create, Read, Update, Delete) data ruangan
- ✅ Pencarian ruangan berdasarkan nama
- ✅ Filter ruangan berdasarkan status
- ✅ Validasi input data
- ✅ Error handling yang comprehensive
- ✅ Response format yang konsisten

## Teknologi yang Digunakan

- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **MySQL** - Database
- **mysql2** - MySQL driver untuk Node.js
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables
- **body-parser** - Parsing request body

## Instalasi

1. Clone atau download project ini
2. Install dependencies:

```bash
npm install
```

3. Setup database MySQL:

   - Buat database MySQL
   - Import file `database/ruangan.sql` ke database Anda
   - Atau jalankan script SQL yang ada di file tersebut

4. Konfigurasi environment:
   - Copy file `.env` dan sesuaikan dengan konfigurasi database Anda:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=db_ruangan
DB_PORT=3306
PORT=3000
```

5. Jalankan aplikasi:

```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Base URL: `http://localhost:3000`

| Method | Endpoint                           | Deskripsi                              |
| ------ | ---------------------------------- | -------------------------------------- |
| GET    | `/`                                | Info API dan dokumentasi               |
| GET    | `/api/ruangan`                     | Mendapatkan semua ruangan              |
| GET    | `/api/ruangan/:id`                 | Mendapatkan ruangan berdasarkan ID     |
| POST   | `/api/ruangan`                     | Menambah ruangan baru                  |
| PUT    | `/api/ruangan/:id`                 | Memperbarui ruangan                    |
| DELETE | `/api/ruangan/:id`                 | Menghapus ruangan                      |
| GET    | `/api/ruangan/search?nama=keyword` | Mencari ruangan berdasarkan nama       |
| GET    | `/api/ruangan/status/:status`      | Mendapatkan ruangan berdasarkan status |

## Contoh Penggunaan

### 1. Mendapatkan Semua Ruangan

```http
GET /api/ruangan
```

### 2. Menambah Ruangan Baru

```http
POST /api/ruangan
Content-Type: application/json

{
  "nama_ruangan": "Ruang Meeting B",
  "kapasitas": 15,
  "lokasi": "Lantai 2, Gedung A",
  "fasilitas": "Proyektor, AC, Whiteboard",
  "status": "tersedia"
}
```

### 3. Memperbarui Ruangan

```http
PUT /api/ruangan/1
Content-Type: application/json

{
  "nama_ruangan": "Ruang Meeting B (Updated)",
  "kapasitas": 20,
  "lokasi": "Lantai 2, Gedung A",
  "fasilitas": "Proyektor, AC, Whiteboard, TV",
  "status": "tersedia"
}
```

### 4. Mencari Ruangan

```http
GET /api/ruangan/search?nama=meeting
```

### 5. Filter Berdasarkan Status

```http
GET /api/ruangan/status/tersedia
```

## Schema Database

```sql
CREATE TABLE ruangan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama_ruangan VARCHAR(100) NOT NULL,
  kapasitas INT NOT NULL,
  lokasi VARCHAR(255) NOT NULL,
  fasilitas TEXT,
  status ENUM('tersedia', 'terpakai', 'maintenance') DEFAULT 'tersedia',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Response Format

### Success Response

```json
{
  "success": true,
  "message": "Pesan sukses",
  "data": {...}
}
```

### Error Response

```json
{
  "success": false,
  "message": "Pesan error",
  "error": "Detail error"
}
```

## Status Ruangan

- `tersedia` - Ruangan tersedia untuk digunakan
- `terpakai` - Ruangan sedang digunakan
- `maintenance` - Ruangan sedang dalam perbaikan

## Pengembangan

Untuk pengembangan lebih lanjut, Anda bisa menambahkan fitur:

- Authentication & Authorization
- Logging
- Rate limiting
- File upload untuk foto ruangan
- Sistem booking ruangan
- Notifikasi
- Dashboard admin

## Lisensi

ISC License
