# Testing API CRUD Ruangan

File ini berisi contoh request untuk testing API menggunakan curl atau tools seperti Postman.

## RUANGAN API

### 1. Mendapatkan Semua Ruangan

```bash
curl -X GET http://localhost:3000/api/ruangan
```

### 2. Mendapatkan Ruangan Berdasarkan ID

```bash
curl -X GET http://localhost:3000/api/ruangan/1
```

### 3. Menambah Ruangan Baru

```bash
curl -X POST http://localhost:3000/api/ruangan \
  -H "Content-Type: application/json" \
  -d '{
    "nama_ruangan": "Ruang Rapat Utama",
    "kapasitas": 25,
    "lokasi": "Lantai 3, Gedung Utama",
    "fasilitas": "Proyektor 4K, Sound System, AC, Whiteboard Digital",
    "status": "tersedia"
  }'
```

### 4. Memperbarui Ruangan

```bash
curl -X PUT http://localhost:3000/api/ruangan/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nama_ruangan": "Ruang Meeting A (Updated)",
    "kapasitas": 15,
    "lokasi": "Lantai 1, Gedung A",
    "fasilitas": "Proyektor, AC, Whiteboard, Monitor LED",
    "status": "tersedia"
  }'
```

### 5. Menghapus Ruangan

```bash
curl -X DELETE http://localhost:3000/api/ruangan/1
```

### 6. Mencari Ruangan Berdasarkan Nama

```bash
curl -X GET "http://localhost:3000/api/ruangan/search?nama=meeting"
```

### 7. Filter Ruangan Berdasarkan Status

```bash
# Ruangan tersedia
curl -X GET http://localhost:3000/api/ruangan/status/tersedia

# Ruangan terpakai
curl -X GET http://localhost:3000/api/ruangan/status/terpakai

# Ruangan maintenance
curl -X GET http://localhost:3000/api/ruangan/status/maintenance
```

## UNIT API

### 1. Mendapatkan Semua Unit

```bash
curl -X GET http://localhost:3000/api/unit
```

### 2. Mendapatkan Unit Berdasarkan ID

```bash
curl -X GET http://localhost:3000/api/unit/1
```

### 3. Menambah Unit Baru

```bash
curl -X POST http://localhost:3000/api/unit \
  -H "Content-Type: application/json" \
  -d '{
    "nama_unit": "Finance Department",
    "deskripsi": "Departemen Keuangan dan Akuntansi"
  }'
```

### 4. Memperbarui Unit

```bash
curl -X PUT http://localhost:3000/api/unit/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nama_unit": "IT Department (Updated)",
    "deskripsi": "Departemen Teknologi Informasi dan Sistem"
  }'
```

### 5. Menghapus Unit

```bash
curl -X DELETE http://localhost:3000/api/unit/1
```

## BOOKING ROOM API

### 1. Mendapatkan Semua Booking

```bash
curl -X GET http://localhost:3000/api/booking-room
```

### 2. Mendapatkan Booking Berdasarkan ID

```bash
curl -X GET http://localhost:3000/api/booking-room/1
```

### 3. Menambah Booking Baru

```bash
curl -X POST http://localhost:3000/api/booking-room \
  -H "Content-Type: application/json" \
  -d '{
    "unit_id": 1,
    "room_id": 1,
    "capacities": 10,
    "date": "2025-10-10",
    "start_at": "09:00:00",
    "end_at": "11:00:00",
    "quantity": 1,
    "consumption": "Meeting bulanan tim IT"
  }'
```

### 4. Memperbarui Booking

```bash
curl -X PUT http://localhost:3000/api/booking-room/1 \
  -H "Content-Type: application/json" \
  -d '{
    "unit_id": 1,
    "room_id": 1,
    "capacities": 8,
    "date": "2025-10-10",
    "start_at": "10:00:00",
    "end_at": "12:00:00",
    "quantity": 1,
    "consumption": "Meeting bulanan tim IT (Updated)"
  }'
```

### 5. Menghapus Booking

```bash
curl -X DELETE http://localhost:3000/api/booking-room/1
```

## Field Mapping Booking Room

- **id**: Primary key auto increment
- **unit_id**: Foreign key ke tabel unit (wajib)
- **room_id**: Foreign key ke tabel ruangan (wajib)
- **capacities**: Jumlah kapasitas yang dibutuhkan (wajib)
- **date**: Tanggal booking (YYYY-MM-DD) (wajib)
- **start_at**: Waktu mulai (HH:mm:ss) (wajib)
- **end_at**: Waktu selesai (HH:mm:ss) (wajib)
- **quantity**: Jumlah item/unit yang digunakan (default: 1)
- **consumption**: Deskripsi penggunaan/keperluan booking

## 8. Mendapatkan Info API

```bash
curl -X GET http://localhost:3000/
```

## Response Format

Semua response menggunakan format JSON dengan struktur:

```json
{
  "success": true/false,
  "message": "Pesan response",
  "data": {} // Data hasil (optional)
}
```
