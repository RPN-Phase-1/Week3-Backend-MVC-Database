-- Kebutuhan:
-- 1. Absensi Karyawan
-- 2. List tugas setiap karyawan
-- 3. Manajemen project pada manager
-- 4. List orang-orang yang mengikuti sebuah project
-- 5. Menghitung pengeluaran project untuk membayar karyawan (hanya manajer)
-- 6. Menghitung keuntungan dari hasil menyelesaikan project (hanya manajer)
-- =====================================================

-- DB ASSUMED Postgres

-- Tabel Karyawan
CREATE TABLE Karyawan (
    id_karyawan SERIAL PRIMARY KEY,
    nama TEXT NOT NULL,
    posisi TEXT NOT NULL,
    gaji_per_jam REAL NOT NULL,
    tanggal_masuk DATE NOT NULL,
    id_manager INTEGER,
    FOREIGN KEY (id_manager) REFERENCES Karyawan(id_karyawan)
);

-- Tabel Project
CREATE TABLE Project (
    id_project SERIAL PRIMARY KEY,
    nama_project TEXT NOT NULL,
    deskripsi TEXT,
    anggaran REAL NOT NULL,
    deadline DATE,
    status TEXT DEFAULT 'doing' CHECK(status IN ('doing', 'done', 'cancelled')),
    id_manager INTEGER NOT NULL,
    FOREIGN KEY (id_manager) REFERENCES Karyawan(id_karyawan)
);

-- Tabel Tugas
CREATE TABLE Tugas (
    id_tugas SERIAL PRIMARY KEY,
    nama_tugas TEXT NOT NULL,
    deskripsi TEXT,
    deadline DATE,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'doing', 'done')),
    id_karyawan INTEGER NOT NULL,
    id_project INTEGER NOT NULL,
    FOREIGN KEY (id_karyawan) REFERENCES Karyawan(id_karyawan),
    FOREIGN KEY (id_project) REFERENCES Project(id_project)
);

-- Tabel ProjectKaryawan (relasi many-to-many: siapa saja yang mengerjakan project)
CREATE TABLE ProjectKaryawan (
    id_project_karyawan SERIAL PRIMARY KEY,
    id_project INTEGER NOT NULL,
    id_karyawan INTEGER NOT NULL,
    jam_kerja INTEGER DEFAULT 0,
    FOREIGN KEY (id_project) REFERENCES Project(id_project),
    FOREIGN KEY (id_karyawan) REFERENCES Karyawan(id_karyawan),
    UNIQUE(id_project, id_karyawan)
);

-- Tabel Absensi
CREATE TABLE Absensi (
    id_absensi SERIAL PRIMARY KEY,
    id_karyawan INTEGER NOT NULL,
    tanggal DATE NOT NULL,
    jam_masuk TIME,
    jam_keluar TIME,
    status TEXT DEFAULT 'hadir' CHECK(status IN ('hadir', 'izin', 'sakit', 'alpha')),
    FOREIGN KEY (id_karyawan) REFERENCES Karyawan(id_karyawan),
    UNIQUE(id_karyawan, tanggal)
);

-- Tabel KeuanganProject (untuk menghitung pengeluaran & keuntungan)
CREATE TABLE KeuanganProject (
    id_keuangan SERIAL PRIMARY KEY,
    id_project INTEGER NOT NULL UNIQUE,
    total_pendapatan REAL DEFAULT 0,
    total_pengeluaran REAL DEFAULT 0,
    FOREIGN KEY (id_project) REFERENCES Project(id_project)
);

-- =====================================================
-- INSERT SAMPLE DATA
-- =====================================================

-- Karyawan
INSERT INTO Karyawan (id_karyawan, nama, posisi, gaji_per_jam, tanggal_masuk, id_manager) VALUES
(1, 'Adit', 'Manager', 150000, '2026-01-10', NULL),
(2, 'Adit 2', 'Staff', 75000, '2026-02-15', 1),
(3, 'Adit Adit', 'Staff', 80000, '2026-03-01', 1),
(4, 'Adit Adit 2', 'Staff', 70000, '2026-03-20', 1);

-- Project
INSERT INTO Project (id_project, nama_project, deskripsi, anggaran, deadline, status, id_manager) VALUES
(1, 'Weng dev', 'Membangun aplikasi web internal perusahaan', 50000000, '2026-12-31', 'doing', 1),
(2, 'DB Migration', 'Migrasi dari SQLite ke PostgreSQL', 30000000, '2026-11-30', 'doing', 1);

-- Tugas
INSERT INTO Tugas (id_tugas, nama_tugas, deskripsi, deadline, status, id_karyawan, id_project) VALUES
(1, 'Desain UI/UX', 'Membuat desain antarmuka pengguna', '2026-10-15', 'done', 2, 1),
(2, 'Implementasi Backend', 'Membangun REST API', '2026-11-15', 'doing', 3, 1),
(3, 'Pengujian Aplikasi', 'Melakukan QA testing', '2026-12-01', 'pending', 4, 1),
(4, 'Persiapan Migrasi', 'Backup database lama', '2026-10-30', 'done', 2, 2),
(5, 'Eksekusi Migrasi', 'Run migration', '2026-11-20', 'pending', 3, 2);

-- ProjectKaryawan
INSERT INTO ProjectKaryawan (id_project_karyawan, id_project, id_karyawan, jam_kerja) VALUES
(1, 1, 2, 120),
(2, 1, 3, 100),
(3, 1, 4, 80),
(4, 2, 2, 60),
(5, 2, 3, 40);

-- Absensi
INSERT INTO Absensi (id_absensi, id_karyawan, tanggal, jam_masuk, jam_keluar, status) VALUES
(1, 1, '2026-08-01', '08:00', '17:00', 'hadir'),
(2, 2, '2026-08-01', '08:30', '17:30', 'hadir'),
(3, 3, '2026-08-01', '09:00', '18:00', 'hadir'),
(4, 4, '2026-08-01', NULL, NULL, 'izin');

-- KeuanganProject
INSERT INTO KeuanganProject (id_keuangan, id_project, total_pendapatan, total_pengeluaran) VALUES
(1, 1, 75000000, 0),
(2, 2, 45000000, 0);


-- =====================================================
-- QUERY KEBUTUHAN
-- =====================================================

-- 1. Melihat absensi karyawan
SELECT k.nama, a.tanggal, a.jam_masuk, a.jam_keluar, a.status
FROM Absensi a
JOIN Karyawan k ON a.id_karyawan = k.id_karyawan
ORDER BY a.tanggal DESC;

-- 2. List tugas setiap karyawan
SELECT k.nama AS karyawan, p.nama_project AS project, t.nama_tugas, t.status, t.deadline
FROM Tugas t
JOIN Karyawan k ON t.id_karyawan = k.id_karyawan
JOIN Project p ON t.id_project = p.id_project
ORDER BY k.nama, t.deadline;

-- 3. Project yang dikelola oleh manager
SELECT p.nama_project, p.anggaran, p.status, p.deadline, k.nama AS manager
FROM Project p
JOIN Karyawan k ON p.id_manager = k.id_karyawan
WHERE k.posisi = 'Manager';

-- 4. List orang-orang yang mengikuti sebuah project
SELECT p.nama_project, k.nama AS karyawan, pk.jam_kerja
FROM Project p
JOIN ProjectKaryawan pk ON p.id_project = pk.id_project
JOIN Karyawan k ON pk.id_karyawan = k.id_karyawan
ORDER BY p.nama_project, k.nama;

-- 5. Menghitung pengeluaran project untuk membayar karyawan (hanya manajer)
SELECT
    p.nama_project,
    SUM(pk.jam_kerja * k.gaji_per_jam) AS total_pengeluaran_gaji
FROM Project p
JOIN ProjectKaryawan pk ON p.id_project = pk.id_project
JOIN Karyawan k ON pk.id_karyawan = k.id_karyawan
GROUP BY p.id_project, p.nama_project;

-- Update pengeluaran di KeuanganProject
UPDATE KeuanganProject
SET total_pengeluaran = (
    SELECT SUM(pk.jam_kerja * k.gaji_per_jam)
    FROM ProjectKaryawan pk
    JOIN Karyawan k ON pk.id_karyawan = k.id_karyawan
    WHERE pk.id_project = KeuanganProject.id_project
);

-- 6. Menghitung keuntungan project (hanya manajer)
SELECT
    p.nama_project,
    kp.total_pendapatan,
    kp.total_pengeluaran,
    (kp.total_pendapatan - kp.total_pengeluaran) AS keuntungan
FROM KeuanganProject kp
JOIN Project p ON kp.id_project = p.id_project
WHERE p.status = 'done';
-- (tidak ada hasil karena project belum done)

-- Tampilkan untuk semua project
SELECT
    p.nama_project,
    kp.total_pendapatan,
    kp.total_pengeluaran,
    (kp.total_pendapatan - kp.total_pengeluaran) AS keuntungan_kerugian
FROM KeuanganProject kp
JOIN Project p ON kp.id_project = p.id_project;