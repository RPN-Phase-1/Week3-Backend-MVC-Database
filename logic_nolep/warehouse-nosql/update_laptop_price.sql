// 6. Perbarui harga 'Laptop' menjadi 1099.99.
db.Products.updateOne({ product_name: 'Laptop' }, { $set: { price: 1099.99 } })