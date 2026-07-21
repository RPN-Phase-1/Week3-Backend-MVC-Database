# Database Desain — Company Management

Desain database perusahaan yang mencakup absensi karyawan, tugas karyawan,
manajemen project oleh manager, anggota project, serta perhitungan
pengeluaran & keuntungan project.

## Desain (ERD)

Lihat `ERD.png` (dibuat dengan [dbdiagram.io](https://dbdiagram.io)).

Tabel:
- **role** — daftar role/jabatan (misal Manager, Developer).
- **employee** — data karyawan, terhubung ke `role`. Kolom
  `salary_per_project` adalah rate/biaya karyawan tersebut saat ditugaskan
  ke sebuah project.
- **project** — data project, punya `budget`, `revenue`, dan `id_manager`
  (FK ke `employee`) yang menunjukkan manager pemilik project tersebut.
- **project_members** — tabel penghubung many-to-many antara `project` dan
  `employee`, berisi siapa saja yang ikut mengerjakan sebuah project.
- **task** — daftar tugas, masing-masing dimiliki oleh satu `employee` dan
  terkait dengan satu `project`.
- **presence** — data absensi harian (jam masuk/keluar) per karyawan.

## Cara menjalankan

```sh
psql -U postgres -h localhost -f create_db.sql
psql -U postgres -h localhost -d company_management -f create_tables.sql
psql -U postgres -h localhost -d company_management -f insert_tables.sql
psql -U postgres -h localhost -d company_management -f queries.sql
```

## Pemetaan kebutuhan -> query (`queries.sql`)

| # | Kebutuhan | Query |
|---|-----------|-------|
| 1 | Absensi Karyawan | Join `employee` + `presence` |
| 2 | List tugas setiap karyawan | Join `task` + `employee` |
| 3 | Manajemen project pada manager | Join `project` + `employee` (via `id_manager`) |
| 4 | List orang-orang yang mengikuti sebuah project | Join `employee` + `project_members` |
| 5 | Pengeluaran project untuk membayar karyawan (hanya manajer) | `SUM(salary_per_project)` per project, dibatasi `id_manager` |
| 6 | Keuntungan dari hasil menyelesaikan project (hanya manajer) | `revenue - SUM(salary_per_project)`, dibatasi `id_manager` |

Untuk query #5 dan #6, kondisi `pr.id_manager = <id_employee manager yang
login>` merepresentasikan pengecekan otorisasi "hanya manajer" — di
aplikasi nyata, nilai ini diisi dari sesi/login manager yang sedang
mengakses data, bukan hardcoded seperti pada contoh ini.
