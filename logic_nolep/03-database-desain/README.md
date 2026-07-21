# Database Desain - Sistem Manajemen Perusahaan

## Entity Relationship Diagram (ERD)

![Image](./screenshot-2026-07-21_13-47-11.png)

┌## Relasi

| Entitas 1 | Relasi | Entitas 2       | Keterangan                               |
| --------- | ------ | --------------- | ---------------------------------------- |
| Karyawan  | 1 → N  | Tugas           | Satu karyawan bisa punya banyak tugas    |
| Karyawan  | 1 → N  | Absensi         | Satu karyawan bisa punya banyak absensi  |
| Karyawan  | 1 → N  | Karyawan        | Manager (self-referencing)               |
| Karyawan  | N → M  | Project         | Melalui ProjectKaryawan                  |
| Project   | 1 → N  | Tugas           | Satu project bisa punya banyak tugas     |
| Project   | 1 → 1  | KeuanganProject | Satu project punya satu catatan keuangan |

## Penjelasan Desain

1. **Normalisasi 3NF**: Semua tabel sudah dalam bentuk normal ketiga
   - Setiap kolom memiliki nilai atomik (1NF)
   - Tidak ada ketergantungan parsial (2NF)
   - Tidak ada ketergantungan transitif (3NF)

2. **Self-referencing Karyawan**: Kolom `id_manager` di tabel Karyawan adalah foreign key yang mereferensi ke `id_karyawan` yang sama. Ini memungkinkan hierarki manager-staff tanpa tabel terpisah.

3. **Many-to-Many Karyawan ↔ Project**: Diimplementasikan dengan tabel penghubung `ProjectKaryawan` yang juga mencatat `jam_kerja` untuk perhitungan penggajian.

4. **Perhitungan Keuangan**:
   - `total_pengeluaran` dihitung dari `SUM(jam_kerja * gaji_per_jam)` di ProjectKaryawan
   - `total_pendapatan` diinput manual
   - `keuntungan = total_pendapatan - total_pengeluaran`

## DB Assumed Postgres
