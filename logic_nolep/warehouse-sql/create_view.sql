-- 11. View yang menunjukkan tingkat stok saat ini untuk semua produk:
-- nama_produk, jumlah, dan lokasi.
CREATE OR REPLACE VIEW current_stock AS
SELECT p.product_name, i.quantity, i.location
FROM Products p
INNER JOIN Inventory i ON i.product_id = p.product_id;

-- Contoh penggunaan view-nya:
SELECT * FROM current_stock;
