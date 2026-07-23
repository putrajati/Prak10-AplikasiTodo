# frontend-todos

Frontend Todo List (React + Vite + axios), dibuat mengikuti struktur proyek `frontend-products` yang kamu unggah (Vite, axios instance dengan interceptor, `config.js` untuk base URL).

## Cara menjalankan

```bash
npm install
npm run dev
```

Atur URL API backend di file `.env`:

```
VITE_API_URL=http://localhost:3000
```

## Kontrak API yang diharapkan

| Aksi            | Method | Endpoint              | Body                          |
|-----------------|--------|------------------------|--------------------------------|
| List todo       | GET    | `/api/v1/todos`        | -                               |
| Tambah todo     | POST   | `/api/v1/todos`        | `{ "title": string, "completed": false }` |
| Toggle selesai  | PUT    | `/api/v1/todos/:id`    | `{ "completed": boolean }`     |
| Hapus todo      | DELETE | `/api/v1/todos/:id`    | -                               |

Setiap todo dari API diasumsikan berbentuk:

```json
{ "id": 1, "title": "Belajar React", "completed": false }
```

Jika endpoint/nama field backend-mu berbeda, sesuaikan di `src/pages/TodoList.jsx` (fungsi `fetchTodos`, `handleAddTodo`, `handleToggleComplete`, `handleDeleteTodo`).

## Struktur komponen

- **List Todo** — ditampilkan sebagai `<ul>` di `TodoList.jsx`, hasil `GET /api/v1/todos`.
- **Add Todo** — form di atas list, `POST` ke API, tombol disable + teks "Menambah..." saat proses berjalan.
- **Toggle Complete** — checkbox per item, `PUT` ke API, item lain tetap bisa dipakai (state pending per-id).
- **Delete Todo** — tombol "🗑️ Hapus" per item, `DELETE` ke API, item lain tetap bisa dipakai (state pending per-id).
- **Filter** — tombol Semua / Aktif / Selesai, filter dilakukan di client dari state `todos`.
- **Loading & Error** — setiap operasi (fetch awal, add, toggle, delete) punya state loading & error masing-masing, ditampilkan secara terpisah supaya error di satu aksi tidak mengganggu aksi lain.
