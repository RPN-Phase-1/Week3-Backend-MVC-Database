-- 1. buat database warehouse dan buat table
CREATE TABLE Products (
    product_id INTEGER PRIMARY KEY,
    product_name TEXT,
    category TEXT,
    price REAL
);

CREATE TABLE Inventory (
    inventory_id INTEGER PRIMARY KEY,
    product_id INTEGER,
    quantity INTEGER,
    location TEXT,
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

CREATE TABLE Orders (
    order_id INTEGER PRIMARY KEY,
    customer_id INTEGER,
    order_date DATE
);

CREATE TABLE OrderDetails (
    order_detail_id INTEGER PRIMARY KEY,
    order_id INTEGER,
    product_id INTEGER,
    quantity INTEGER,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (product_id) REFERENCES Products(product_id)
);

-- 2. insert products data
INSERT INTO Products VALUES (1, 'Laptop', 'Elektronik', 999.99);
INSERT INTO Products VALUES (2, 'Desk Chair', 'Perabot', 199.99);
INSERT INTO Products VALUES (3, 'Printer', 'Elektronik', 299.99);
INSERT INTO Products VALUES (4, 'Bookshelf', 'Perabot', 149.99);

-- 3. show product-price![alt text](image.png)
SELECT product_name, price 
FROM Products 
ORDER BY price DESC;

-- 4. insert inventory data
INSERT INTO Inventory VALUES (1, 1, 50, 'Warehouse A');
INSERT INTO Inventory VALUES (2, 2, 30, 'Warehouse B');
INSERT INTO Inventory VALUES (3, 3, 20, 'Warehouse A');
INSERT INTO Inventory VALUES (4, 4, 40, 'Warehouse B');

-- 5. join produk-inventoris
SELECT p.product_name, i.quantity, i.location
FROM Products p
JOIN Inventory i ON p.product_id = i.product_id;

-- 6. update harga laptop
UPDATE Products SET price = 1099.99 WHERE product_name = 'Laptop';

-- 7. hitung total inventaris tiap gudang
SELECT location, SUM(price * quantity) AS total_value
FROM Inventory i
JOIN Products p ON i.product_id = p.product_id
GROUP BY location;

-- 8. insert to orders & order details
INSERT INTO Orders VALUES (1, 101, '2024-08-12'), (2, 102, '2024-08-13');
INSERT INTO OrderDetails VALUES (1, 1, 1, 2), (2, 1, 3, 1), (3, 2, 2, 1), (4, 2, 4, 2);

-- 9. query for Order Totals
SELECT o.order_id, o.order_date, SUM(p.price * od.quantity) AS total_amount
FROM Orders o
JOIN OrderDetails od ON o.order_id = od.order_id
JOIN Products p ON od.product_id = p.product_id
GROUP BY o.order_id;

-- 10. unordered product
SELECT p.product_id, p.product_name
FROM Products p
LEFT JOIN OrderDetails od ON p.product_id = od.product_id
WHERE od.product_id IS NULL;

-- 11.
CREATE VIEW CurrentStockStatus AS
SELECT p.product_name, i.quantity, i.location
FROM Products p
JOIN Inventory i ON p.product_id = i.product_id;
SELECT * FROM CurrentStockStatus;