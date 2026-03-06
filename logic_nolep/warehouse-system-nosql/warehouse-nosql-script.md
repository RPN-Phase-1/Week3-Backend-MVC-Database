## 1. buat database warehouse dan buat collection untuk warehouse
```
use warehousedb
switched to db warehousedb
db.createCollection("products")
db.createCollection("inventory")
db.createCollection("orders")
```
![alt text](1.png)

## 2. insert data ke products
```
db.products.insertMany([{_id: 1, product_name: "Laptop", category: "Elektronik",price: 999.99},
                        {_id: 2, product_name: "Meja Kursi", category: "Perabot",price: 199.99 },
                        {_id: 3, product_name: "Printer", category: "Elektronik",price: 299.99},
                        {_id: 4, product_name: "Rak Buku", category: "Perabot",price: 149.99}])
```
![insert data to products](2.png)

## 3. show products data

```
db.products.find({}, {product_name: 1, price: 1, _id: 0 }).sort({ price: 1 })
```
![showproducts](3.png)

## 4. insert data to inventory
```
db.inventory.insertMany([
  { _id: 1, product_id: 1, quantity: 50, location: 'Gudang A' },
  { _id: 2, product_id: 2, quantity: 30, location: 'Gudang B' },
  { _id: 3, product_id: 3, quantity: 20, location: 'Gudang A' },
  { _id: 4, product_id: 4, quantity: 40, location: 'Gudang B' }
])
```
![inventory data insert](4.png)

## 5. aggregate inventory-products (product name, quantity, loc)

```
db.inventory.aggregate([
  {
    $lookup: {
      from: "products",    
      localField: "product_id",
      foreignField: "_id", 
      as: "product_details" 
    }
  },
  { $unwind: "$product_details" },
  {
    $project: { 
      _id: 0,
      product_name: "$product_details.product_name", 
      quantity: "$quantity",          
      location: "$location"                         
    }
  }
])
```

![alt text](5.png)

## 6. update harga laptop

```
db.products.updateOne(
  { product_name: "Laptop" }, 
  { $set: { price: 1099.99 } } );
```
![alt text](6.png)


## 7. total tiap gudang
```
db.inventory.aggregate([
  {
    $lookup: {
      from: "products",
      localField: "product_id",
      foreignField: "_id",
      as: "product"
    }
  },
  { $unwind: "$product" },
  {
    $group: {
      _id: "$location",
      total_value: { 
        $sum: { $multiply: ["$quantity", "$product.price"] } 
      }
    }
  },
]);
```
![alt text](7.png)

## 8. insert to orders collection
```
db.orders.insertMany([
  {
    _id: 1,
    customer_id: 101,
    order_date: ISODate("2024-08-12"),
    order_details: [
      { product_id: 1, quantity: 2 },
      { product_id: 3, quantity: 1 }
    ]
  },
  {
    _id: 2,
    customer_id: 102,
    order_date: ISODate("2024-08-13"),
    order_details: [
      { product_id: 2, quantity: 1 },
      { product_id: 4, quantity: 2 }
    ]
  }
]);
```
![alt text](8.png)
## 9. total amount tiap order
```
db.orders.aggregate([
  { $unwind: "$order_details" },
  {
    $lookup: {
      from: "products",
      localField: "order_details.product_id",
      foreignField: "_id",
      as: "product_detail"
    }
  },
  { $unwind: "$product_detail" },
  {
    $group: {
        _id: {order_id: "$_id", order_date: "$order_date" },
        total_amount: { $sum: { $multiply: ["$order_details.quantity", "$product_detail.price"] } 
    	}
    }
  },
  { $sort: { _id: 1 } },
  {
    $project: {
      _id: 0,
      order_id: "_id.order_id",
      order_date: "$_id.order_date",
      total_amount: { $round: ["$total_amount", 2] }
    }
  }
]);
```
![alt text](9.png)

## 10. product never been ordered
```
db.products.aggregate([
  {
    $lookup: {
      from: "orders",
      localField: "_id",
      foreignField: "order_details.product_id",
      as: "order_history"
    }
  },
  { 
    $match: { 
      order_history: { $size: 0 } 
    } 
  },
  {
    $project: {
      _id: 1,
      product_name: 1,
      category: 1
    }
  }
]);
```
