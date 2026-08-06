// 3. Semua produk beserta nama dan harganya, diurutkan menaik (ascending).
db.Products.find({}, { _id: 0, product_name: 1, price: 1 }).sort({ price: 1 })
