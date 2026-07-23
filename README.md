# Aplikasi Todo (Fullstack)

Aplikasi Todo List fullstack: **React (Vite)** di sisi frontend dan **NestJS + TypeORM + MySQL** di sisi backend.

## Struktur Repository

```
Aplikasi-Todo/
├── todo-frontend/     # React + Vite + Bootstrap — antarmuka pengguna
└── todo-backend/      # NestJS + TypeORM + MySQL — REST API
```

Masing-masing folder punya `README.md` sendiri dengan detail lengkap:
- [`todo-frontend/README.md`](./todo-frontend/README.md)
- [`todo-backend/README.md`](./todo-backend/README.md)

## Tech Stack

| Layer     | Teknologi                                      |
|-----------|--------------------------------------------------|
| Frontend  | React 19, Vite, Bootstrap 5, Axios                |
| Backend   | NestJS 11, TypeORM, MySQL, class-validator        |
| Database  | MySQL (bisa lewat XAMPP)                          |

## Cara Menjalankan (Development)

Perlu **2 terminal terpisah** — backend dan frontend dijalankan sendiri-sendiri.

### 1. Siapkan Database

- Jalankan MySQL (misalnya lewat XAMPP).
- Buat database kosong, misal `todo_db`, lewat phpMyAdmin. Tabel akan otomatis dibuat oleh TypeORM (`synchronize: true`) saat backend pertama kali dijalankan.

### 2. Jalankan Backend

```bash
cd todo-backend
npm install
```

Buat file `.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_DATABASE=todo_db
PORT=3000
```

Jalankan:
```bash
npm run start:dev
```

Backend aktif di `http://localhost:3000`, dengan endpoint utama di `http://localhost:3000/api/v1/todos`.

### 3. Jalankan Frontend

```bash
cd todo-frontend
npm install
```

Buat file `.env`:
```
VITE_API_URL=http://localhost:3000/api/v1
```

Jalankan:
```bash
npm run dev
```

Frontend aktif di `http://localhost:5173` dan otomatis terhubung ke backend di atas.

## Alur Komunikasi

```
Browser (React, :5173)
     │  axios request (VITE_API_URL)
     ▼
NestJS REST API (:3000/api/v1/todos)
     │  TypeORM Repository
     ▼
MySQL Database (todo_db)
```

- Frontend memanggil endpoint `/todos` (GET, POST, PUT, DELETE) lewat instance axios di `todo-frontend/src/api/axios.js`.
- Backend memvalidasi request lewat `ValidationPipe` global (`whitelist`, `forbidNonWhitelisted`, `transform`), lalu meneruskan ke `TodosService` yang mengakses database lewat `Repository<Todo>` (TypeORM).
- CORS di backend (`todo-backend/src/main.ts`) sudah mengizinkan origin `http://localhost:5173` dan `http://localhost:5174`, sesuai default port Vite.

## Fitur Utama

- Tambah, lihat, edit, hapus todo (CRUD lengkap).
- Tandai todo selesai/belum selesai (toggle `completed`).
- Set priority (`low` / `medium` / `high`) dan due date per todo.
- Filter tampilan: Semua / Aktif / Selesai (dilakukan di sisi client).
- Notifikasi sukses & pesan error yang informatif di setiap aksi.

## Troubleshooting Singkat

| Masalah                                   | Kemungkinan Sebab & Solusi                                                            |
|--------------------------------------------|------------------------------------------------------------------------------------------|
| Frontend error "Tidak dapat terhubung ke server" | Pastikan backend sudah running di port 3000, dan `VITE_API_URL` di `.env` frontend benar. |
| Error CORS di console browser              | Pastikan port frontend (5173/5174) sudah termasuk di `app.enableCors()` pada `todo-backend/src/main.ts`. |
| Tabel tidak terbentuk di MySQL              | Pastikan database (`DB_DATABASE`) sudah dibuat kosong dan kredensial `.env` backend benar. |
| 400 Bad Request saat submit form            | Cek field yang dikirim sudah sesuai aturan validasi di `todo-backend/src/todos/dto/create-todo.dto.ts`. |

Untuk detail lebih lanjut (struktur folder, daftar endpoint, contoh JSON, dan penjelasan tiap komponen), lihat README di masing-masing folder `todo-frontend/` dan `todo-backend/`.
