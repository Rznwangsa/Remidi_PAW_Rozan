# Remedial Praktikum PAW 2026 — Manajemen Menu & Stok Kafe

Implementasi proyek berdasarkan PDF Remedial Praktikum PAW 2026: Express + TypeORM + PostgreSQL + SvelteKit (Svelte 5).

## Struktur
- `remedial-api-kafe/` — REST API, TypeORM, PostgreSQL, JWT.
- `remedial-web-kafe/` — SPA SvelteKit, katalog, login, admin CRUD.
- `laporan-screenshot/` — checklist dan template laporan bukti pengujian.

## Persiapan
1. Install Node.js 22 LTS dan PostgreSQL 16.
2. Jalankan PostgreSQL, lalu buat database kosong `kafe_db` melalui pgAdmin atau psql:
   ```sql
   CREATE DATABASE kafe_db;
   ```
3. Salin `remedial-api-kafe/.env.example` menjadi `.env`, lalu isi password PostgreSQL lokal pada `DB_PASSWORD` dan ubah `JWT_SECRET`.
4. Salin `remedial-web-kafe/.env.example` menjadi `.env`.

## Instalasi dan menjalankan
Buka dua terminal VS Code.

**Terminal 1 — Backend**
```bash
cd remedial-paw-kafe/remedial-api-kafe
npm install
npm run dev
```
Backend berjalan di `http://localhost:4000`. Cek `http://localhost:4000/api/health`.

**Terminal 2 — Frontend**
```bash
cd remedial-paw-kafe/remedial-web-kafe
npm install
npm run dev
```
Frontend berjalan di `http://localhost:5173`.

## Membuat akun admin pertama
Setelah backend aktif, jalankan di terminal baru (PowerShell):
```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:4000/api/auth/register -ContentType 'application/json' -Body '{"email":"admin@kafe.com","password":"rahasia123"}'
```
Akun pengujian sesuai skenario PDF:
- Email: `admin@kafe.com`
- Password: `rahasia123`

Jika email sudah terdaftar, tidak perlu register ulang; langsung login.

## Fitur
- Registrasi dan login admin dengan bcrypt + JWT.
- Endpoint publik `GET /api/menu`.
- Endpoint terproteksi JWT `POST`, `PUT`, `DELETE /api/menu`.
- Validasi nama, kategori, harga, dan stok; kesalahan dikirim per field.
- Dashboard admin untuk tambah, edit, hapus, dan melihat menu.
- Katalog publik dengan pencarian dan filter kategori reaktif.
- Status stok tersedia/habis.
- Fallback 3 data ketika backend tidak tersedia.
- SPA static build dengan fallback `index.html`.

## Build dan pemeriksaan
```bash
cd remedial-web-kafe
npm run check
npm run build
npm run preview
```
Hasil build static dibuat pada folder `build/` (sesuai adapter-static).

## Catatan penting
- Sesuaikan password PostgreSQL di file `.env`; jangan mengunggah `.env` ke GitHub.
- Tabel `user` dan `menu` dibuat otomatis oleh TypeORM (`synchronize: true`) saat backend pertama kali terhubung ke database.
- Folder `node_modules`, `.svelte-kit`, `dist`, dan `build` tidak disertakan di ZIP karena dibuat otomatis oleh npm/build.
- Sumber frontend menggunakan file `.svelte` sesuai PDF. Tidak ada file halaman `.html` manual. `src/app.html` adalah template wajib SvelteKit dan hasil build SPA memerlukan `index.html`; jangan mengganti nama file output tersebut menjadi `.htm` karena dapat merusak fallback SPA.
- Screenshot pada laporan harus diambil dari aplikasi yang benar-benar dijalankan di komputer sendiri. Gambar contoh atau mockup tidak dapat menggantikan bukti pengujian.
