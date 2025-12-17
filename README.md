# Tugas Individu 3 - Pengembangan Aplikasi Web RA ✅

**Nama:** Anisah Octa Rohila  
**NIM:** 123140137  
**Kelas:** Pengembangan Aplikasi Web RA

---

## Deskripsi Singkat
Proyek ini adalah tugas individu yang berisi aplikasi full-stack sederhana dengan backend menggunakan Flask dan frontend menggunakan React (Vite). Aplikasi memungkinkan pengguna untuk menambahkan dan melihat ulasan (review) serta menampilkan hasil analisis.

## Struktur Proyek
- backend/
  - app.py — server Flask
  - requirements.txt — dependensi Python
  - test_gemini.py — file pengujian
- frontend/
  - src/ — kode sumber React
  - public/ — aset publik
  - package.json — dependensi dan script frontend

---

## Persyaratan
- Python 3.8+ (direkomendasikan 3.10+)
- Node.js 16+ dan npm/yarn

---

## Setup & Menjalankan (Local) 🔧

### Backend (Flask)
1. Buka terminal di folder `backend`:

```bash
cd backend
python -m venv venv
# Windows PowerShell
venv\Scripts\Activate.ps1
# atau Command Prompt
venv\Scripts\activate
```
2. Install dependensi:

```bash
pip install -r requirements.txt
```
3. Jalankan server:

```bash
# jika menggunakan app.py langsung
python app.py
# atau jika menggunakan flask CLI
# Windows (PowerShell)
$env:FLASK_APP = "app.py"
flask run
```
Server akan berjalan pada http://127.0.0.1:5000 secara default.

### Frontend (React + Vite)
1. Buka terminal di folder `frontend`:

```bash
cd frontend
npm install
```
2. Jalankan dev server:

```bash
npm run dev
```
Arahkan browser ke alamat yang ditampilkan (biasanya http://localhost:5173).

---

## Menjalankan Test
- Backend memiliki file `test_gemini.py`. Jalankan dengan:

```bash
cd backend
pytest
```

---

## API
Lihat `backend/app.py` untuk endpoint yang tersedia. Contoh endpoint yang umum dipakai:
- `GET /reviews` — ambil daftar ulasan
- `POST /reviews` — tambah ulasan

---

## Kontribusi
Proyek ini dibuat sebagai tugas individu; untuk perbaikan atau saran, silakan hubungi penulis.

---

## Lisensi
Gunakan sesuai kebutuhan akademik atau edukasi. Tidak ada lisensi khusus ditetapkan.

---

> Dibuat oleh **Anisah Octa Rohila** — NIM: 123140137 — Kelas: Pengembangan Aplikasi Web RA
