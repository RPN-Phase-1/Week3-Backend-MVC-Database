-- 1. create table (products, inventory, orders, order details) --

CREATE TABLE Products (
product_id INT PRIMARY KEY AUTO_INCREMENT, 
product_name VARCHAR(255) NOT NULL, 
category VARCHAR(255) NOT NULL, 
price DECIMAL(20, 2) NOT NULL
);

CREATE TABLE Inventory (
inventory_id INT PRIMARY KEY AUTO_INCREMENT, 
product_id INT NOT NULL, 
quantity INT NOT NULL, 
location VARCHAR(255) NOT NULL,

FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

CREATE TABLE Orders (
order_id INT PRIMARY KEY AUTO_INCREMENT, 
customer_id INT NOT NULL, 
order_date DATE NOT NULL
);

CREATE TABLE OrderDetails (
order_detail_id INT PRIMARY KEY AUTO_INCREMENT, 
order_id INT NOT NULL, 
product_id INT NOT NULL, 
quantity INT NOT NULL,

FOREIGN KEY (order_id) REFERENCES Orders(order_id),
FOREIGN KEY (product_id) REFERENCES Products(product_id)
);


-- 2. insert data to table Products --
INSERT INTO Products (product_id, product_name, category, price)
values (1, 'Laptop', 'Elektronik', 999.99),
(2, 'Meja Kursi', 'Perabot', 199.99),
(3, 'Printer', 'Elektronik', 299.99),
(4, 'Rak Buku', 'Perabot', 149.99)


-- 3. menampilkan nama produk dan harga, diurutkan by harga dengan descending -- 
SELECT product_name, price FROM Products
ORDER BY price desc


-- 4. insert data to table Inventory --
INSERT INTO Inventory (inventory_id, product_id, quantity, location)
VALUES (1, 1, 50, 'Gudang A'),
(2, 2, 30, 'Gudang B'),
(3, 3, 20, 'Gudang A'),
(4, 4, 40, 'Gudang B');


-- 5. menggabungkan tabel Products dan Inventory, menampilkan nama produk, kuantitas, location untuk semua produk -- 
SELECT p.product_name, i.quantity, i.location FROM Products p
JOIN Inventory i ON p.product_id = i.product_id 


-- 6. update harga Laptop menjadi 1099,99 --
UPDATE Products SET price = 1099.99 WHERE product_name = 'Laptop'


-- 7. menghitung nilai total inventaris pada setiap gudang -- 
SELECT i.location, SUM(p.price * i.quantity) AS total_value FROM Products p
JOIN Inventory i ON p.product_id = i.product_id 
GROUP BY i.location;


-- 8. insert data to orders dan order details --
INSERT INTO Orders (order_id, customer_id, order_date)
VALUES (1, 101, '2024-08-12'), 
(2, 102, '2024-08-13');

INSERT INTO OrderDetails (order_detail_id, order_id, product_id, quantity)
VALUES (1, 1, 1, 2), (2, 1, 3, 1), (3, 2, 2, 1), (4, 2, 4, 2);


-- 9. menampilkan jumlah total untuk setiap pesanan, termasuk order_id, order_date, dan total_amount --
SELECT o.order_id, o.order_date, SUM(p.price  * d.quantity) AS total_amount FROM Orders o
JOIN OrderDetails d ON o.order_id = d.order_id
JOIN Products p ON p.product_id = d.product_id 
GROUP BY o.order_id, o.order_date;


-- 10. mencari produk yang belum pernah dipesan --
SELECT p.product_id, p.product_name FROM Products p 
LEFT JOIN OrderDetails d ON p.product_id = d.product_id 
WHERE d.product_id IS NULL;


-- 11. menampilkan tingkat stok saat ini untuk semua produk, termasuk nama_produk, jumlah, dan lokasi --
SELECT p.product_name, i.quantity, i.location FROM Products p
JOIN Inventory i ON p.product_id = i.product_id;




