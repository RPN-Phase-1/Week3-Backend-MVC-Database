-- =========================================================
-- 1. Absensi Karyawan
-- =========================================================
SELECT e.name, p.date, p.entry_time, p.clock_out
FROM employee e
INNER JOIN presence p ON e.id_employee = p.id_employee
ORDER BY p.date;

-- =========================================================
-- 2. List tugas setiap karyawan
-- =========================================================
SELECT e.name, t.task_name, t.status
FROM task t
INNER JOIN employee e ON t.id_employee = e.id_employee
ORDER BY e.name;

-- =========================================================
-- 3. Manajemen project pada manager
--    (daftar semua project yang dikelola oleh seorang manager)
-- =========================================================
SELECT pr.id_project, pr.project_name, pr.budget, pr.revenue, e.name AS manager_name
FROM project pr
INNER JOIN employee e ON pr.id_manager = e.id_employee
WHERE e.id_employee = 101; -- ganti dengan id_employee manager yang login

-- =========================================================
-- 4. List orang-orang yang mengikuti sebuah project yang dia kerjakan
-- =========================================================
SELECT e.name
FROM employee e
INNER JOIN project_members pm ON e.id_employee = pm.id_employee
WHERE pm.id_project = 1;

-- =========================================================
-- 5. Pengeluaran project untuk membayar karyawan (hanya manajer)
--    id_manager pada project harus cocok dengan manager yang meminta data
--    (di sini dicontohkan manager dengan id_employee = 101).
-- =========================================================
SELECT pr.id_project, pr.project_name, SUM(e.salary_per_project) AS total_pengeluaran
FROM project pr
INNER JOIN project_members pm ON pm.id_project = pr.id_project
INNER JOIN employee e ON e.id_employee = pm.id_employee
WHERE pr.id_project = 1
  AND pr.id_manager = 101 -- pastikan hanya manager project ini yang bisa melihat
GROUP BY pr.id_project, pr.project_name;

-- =========================================================
-- 6. Keuntungan dari hasil menyelesaikan project (hanya manajer)
-- =========================================================
SELECT pr.id_project,
       pr.project_name,
       pr.revenue,
       SUM(e.salary_per_project) AS total_pengeluaran,
       pr.revenue - SUM(e.salary_per_project) AS profit
FROM project pr
INNER JOIN project_members pm ON pm.id_project = pr.id_project
INNER JOIN employee e ON e.id_employee = pm.id_employee
WHERE pr.id_project = 1
  AND pr.id_manager = 101 -- pastikan hanya manager project ini yang bisa melihat
GROUP BY pr.id_project, pr.project_name, pr.revenue;
