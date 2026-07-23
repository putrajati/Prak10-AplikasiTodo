# Todo Backend (NestJS + TypeORM + MySQL)

REST API untuk aplikasi Todo List, dibangun dengan NestJS, TypeORM, dan MySQL.

## Struktur Project

```
todo-backend/
├── src/
│   ├── main.ts                     # Entry point, ValidationPipe global, CORS
│   ├── app.module.ts               # Root module + koneksi TypeORM (via ConfigModule)
│   ├── todos/
│   │   ├── entities/todo.entity.ts
│   │   ├── dto/create-todo.dto.ts
│   │   ├── dto/update-todo.dto.ts   (PartialType dari CreateTodoDto)
│   │   ├── todos.controller.ts
│   │   ├── todos.service.ts
│   │   └── todos.module.ts
│   └── products/                   # Modul CRUD Products (terpisah dari Todo)
│       ├── entities/product.entity.ts
│       ├── dto/
│       ├── products.controller.ts
│       ├── products.service.ts
│       └── products.module.ts
└── test/
```

## Persyaratan

- Node.js (v18+)
- MySQL (bisa lewat XAMPP/MySQL server lokal)

## Instalasi

```bash
npm install
```

## Konfigurasi Environment (`.env`)

Buat file `.env` di root project:

```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_DATABASE=todo_db
PORT=3000
```

> Catatan: variabel `PORT` di atas saat ini **belum dipakai** oleh `main.ts` — port masih hardcode ke `3000` (`app.listen(3000)`). Sesuaikan `main.ts` jika ingin port benar-benar diambil dari `.env`.

Database (`DB_DATABASE`) tidak perlu dibuat tabelnya secara manual — cukup buat database kosong di phpMyAdmin/MySQL, karena `synchronize: true` di `app.module.ts` akan otomatis membuat tabel `todo` dan `product` berdasarkan entity yang ada.

## Menjalankan Aplikasi

```bash
# development (watch mode)
npm run start:dev

# production
npm run build
npm run start:prod
```

Server berjalan di `http://localhost:3000`. Semua query SQL akan tercetak di terminal karena `logging: true`.

## CORS

CORS sudah diaktifkan untuk origin frontend Vite secara default:
```
http://localhost:5173
http://localhost:5174
```
Sesuaikan di `src/main.ts` (`app.enableCors(...)`) jika frontend berjalan di port/domain lain.

## Endpoint: Todos

Base path: **`/api/v1/todos`**

| Method | Endpoint            | Keterangan                          |
|--------|----------------------|--------------------------------------|
| POST   | `/api/v1/todos`       | Tambah todo baru                    |
| GET    | `/api/v1/todos`       | Ambil semua todo (urut terbaru dulu) |
| GET    | `/api/v1/todos/:id`   | Ambil detail todo berdasarkan ID    |
| PUT    | `/api/v1/todos/:id`   | Update todo (partial update)        |
| DELETE | `/api/v1/todos/:id`   | Hapus todo                          |

### Struktur data `Todo`

| Field       | Tipe                          | Keterangan                          |
|-------------|--------------------------------|--------------------------------------|
| id          | number                         | Auto increment                      |
| title       | string (max 200)               | Wajib diisi                          |
| description | string (max 1000, nullable)    | Opsional                            |
| priority    | `'low' \| 'medium' \| 'high'`  | Default: `'medium'`                 |
| dueDate     | date (`YYYY-MM-DD`, nullable)  | Opsional                            |
| completed   | boolean                        | Default: `false`                    |
| createdAt   | date                           | Otomatis diisi TypeORM              |
| updatedAt   | date                           | Otomatis diisi TypeORM              |

### Contoh Body — POST `/api/v1/todos`

```json
{
  "title": "Belajar NestJS",
  "description": "Pelajari module, service, dan repository pattern",
  "priority": "high",
  "dueDate": "2026-08-01"
}
```

### Contoh Body — PUT `/api/v1/todos/:id` (toggle selesai)

```json
{
  "completed": true
}
```

## Validasi

`ValidationPipe` global diaktifkan di `main.ts` dengan opsi:
- `whitelist: true` — properti yang tidak ada di DTO otomatis dihapus.
- `forbidNonWhitelisted: true` — request ditolak (400) jika ada properti asing di body.
- `transform: true` — payload otomatis ditransformasi ke tipe DTO.

Aturan validasi `CreateTodoDto`:
- `title` — wajib, string, maksimal 200 karakter.
- `description` — opsional, string, maksimal 1000 karakter.
- `priority` — opsional, harus salah satu dari `low`, `medium`, `high`.
- `dueDate` — opsional, harus format tanggal valid (ISO date string).
- `completed` — opsional, boolean.

`UpdateTodoDto` menggunakan `PartialType(CreateTodoDto)`, sehingga semua field di atas menjadi opsional saat update.

## Error Handling

- **404 Not Found** — dilempar `NotFoundException` saat `findOne`, `update`, atau `delete` dipanggil dengan `id` yang tidak ada di database.
- **400 Bad Request** — otomatis dilempar oleh `ValidationPipe` saat body tidak lolos validasi DTO (field kosong, tipe salah, atau ada field asing).

## Modul Products

Selain `todos`, project ini juga memiliki modul `products` (`/api/v1/products`) dengan pola yang sama (Controller–Service–Repository–DTO), termasuk fitur pencarian (`?search=`) dan filter kategori (`?category=`). Modul ini independen dari fitur Todo dan bisa dihapus jika tidak dibutuhkan.

## Testing

```bash
npm run test        # unit test
npm run test:e2e    # end-to-end test
npm run test:cov    # coverage report
```
