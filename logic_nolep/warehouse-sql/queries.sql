-- 3. Semua produk beserta nama dan harganya, diurutkan berdasarkan harga menurun.
SELECT product_name, price
FROM Products
ORDER BY price DESC;

-- 5. Gabungan Products + Inventory: nama produk, kuantitas, dan lokasi.
SELECT p.product_name, i.quantity, i.location
FROM Products p
INNER JOIN Inventory i ON p.product_id = i.product_id;

-- 7. Total nilai inventaris per lokasi gudang (jalankan setelah update_price.sql).
SELECT i.location, SUM(p.price * i.quantity) AS total_value
FROM Inventory i
INNER JOIN Products p ON p.product_id = i.product_id
GROUP BY i.location;

-- 9. Total jumlah (total_amount) untuk setiap pesanan.
SELECT od.order_id, o.order_date, SUM(p.price * od.quantity) AS total_amount
FROM OrderDetails od
INNER JOIN Orders o ON od.order_id = o.order_id
INNER JOIN Products p ON p.product_id = od.product_id
GROUP BY od.order_id, o.order_date
ORDER BY od.order_id;

-- 10. Produk yang belum pernah dipesan.
-- Harus dimulai dari Products (bukan OrderDetails) supaya produk tanpa
-- baris OrderDetails sama sekali ikut terjaring lewat LEFT JOIN.
SELECT p.product_id, p.product_name
FROM Products p
LEFT JOIN OrderDetails od ON od.product_id = p.product_id
WHERE od.order_detail_id IS NULL;
