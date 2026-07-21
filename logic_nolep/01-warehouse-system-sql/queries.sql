-- 1. Create tables
CREATE TABLE IF NOT EXISTS Products (
    product_id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL
);

CREATE TABLE IF NOT EXISTS Inventory (
    inventory_id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    location TEXT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

CREATE TABLE IF NOT EXISTS Orders (
    order_id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_id INTEGER NOT NULL,
    order_date TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS OrderDetails (
    order_detail_id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

-- =====================================================

-- 2. Insert data into Products
INSERT INTO Products (product_id, product_name, category, price) VALUES
    (1, 'Laptop', 'Elektronik', 999.99),
    (2, 'Meja Kursi', 'Perabot', 199.99),
    (3, 'Printer', 'Elektronik', 299.99),
    (4, 'Rak Buku', 'Perabot', 149.99);

-- =====================================================

-- 3. Tampilkan semua produk beserta nama dan harga, diurutkan berdasarkan harga menurun
SELECT product_name, price FROM Products ORDER BY price DESC;

-- =====================================================

-- 4. Insert data ke Inventory
INSERT INTO Inventory (inventory_id, product_id, quantity, location) VALUES
    (1, 1, 50, 'Gudang A'),
    (2, 2, 30, 'Gudang B'),
    (3, 3, 20, 'Gudang A'),
    (4, 4, 40, 'Gudang B');

-- =====================================================

-- 5. JOIN Products dan Inventory: tampilkan nama produk, quantity, location
SELECT p.product_name, i.quantity, i.location
FROM Products p
JOIN Inventory i ON p.product_id = i.product_id;

-- =====================================================

-- 6. Update harga Laptop menjadi 1099.99
UPDATE Products SET price = 1099.99 WHERE product_name = 'Laptop';

-- =====================================================

-- 7. Hitung total nilai inventory per gudang (setelah update harga)
SELECT i.location AS location, SUM(i.quantity * p.price) AS total_value
FROM Inventory i
JOIN Products p ON i.product_id = p.product_id
GROUP BY i.location;

-- =====================================================

-- 8. Insert data ke Orders dan OrderDetails
INSERT INTO Orders (order_id, customer_id, order_date) VALUES
    (1, 101, '2024-08-12'),
    (2, 102, '2024-08-13');

INSERT INTO OrderDetails (order_detail_id, order_id, product_id, quantity) VALUES
    (1, 1, 1, 2),
    (2, 1, 3, 1),
    (3, 2, 2, 1),
    (4, 2, 4, 2);

-- =====================================================

-- 9. Tampilkan total amount untuk setiap pesanan
SELECT
    o.order_id,
    o.order_date,
    SUM(od.quantity * p.price) AS total_amount
FROM Orders o
JOIN OrderDetails od ON o.order_id = od.order_id
JOIN Products p ON od.product_id = p.product_id
GROUP BY o.order_id, o.order_date;

-- =====================================================

-- 10. Cari produk yang belum pernah dipesan
SELECT p.product_id, p.product_name
FROM Products p
LEFT JOIN OrderDetails od ON p.product_id = od.product_id
WHERE od.product_id IS NULL;

-- =====================================================

-- 11. Buat VIEW untuk stok level saat ini
CREATE VIEW IF NOT EXISTS StockLevels AS
SELECT p.product_name, i.quantity, i.location
FROM Products p
JOIN Inventory i ON p.product_id = i.product_id;

-- Test the view
SELECT * FROM StockLevels;
