// 1. buat db warehouse dan 3 collection
use("warehouse");

db.createCollection("Products");
db.createCollection("Inventory");
db.createCollection("Orders");

// 2. insert data to Products
db.Products.insertMany([
  { _id: 1, product_name: "Laptop", category: "Elektronik", price: 999.99 },
  { _id: 2, product_name: "Meja Kursi", category: "Perabot", price: 199.99 },
  { _id: 3, product_name: "Printer", category: "Elektronik", price: 299.99 },
  { _id: 4, product_name: "Rak Buku", category: "Perabot", price: 149.99 },
])


// 3. menampilkan semua produk beserta nama dan harganya, diurutkan berdasarkan harga (ascending)
db.Products.find({}, {_id: 0, product_name: 1, price: 1}).sort({price: 1})


// 4. insert data to Inventory
db.Inventory.insertMany([
  {_id: 1, product_id: 1, quantity: 50, location: 'Gudang A'},
  {_id: 2, product_id: 2, quantity: 30, location: 'Gudang B'},
  {_id: 3, product_id: 3, quantity: 20, location: 'Gudang A'},
  {_id: 4, product_id: 4, quantity: 40, location: 'Gudang B'}
])


// 5. aggregate Product and Inventory (product_name, quantity, location)
db.Products.aggregate([
  {
    $lookup: {
    from: "Inventory",
    localField: "_id",
    foreignField: "product_id",
    as: "product_inventory" 
    } 
  },
  {
    $unwind: "$product_inventory"
  },
  {
    $project: {
      product_name: 1,
      quantity: "$product_inventory.quantity",
      location: "$product_inventory.location",
      _id: 0
    }
  }
])


// 6. update harga Laptop menjadi 1099,99
db.Products.updateOne({product_name: "Laptop"}, {$set: {price: 1099.99}})


// 7. menampilkan nilai total setiap inventaris
db.Products.aggregate([
    {
      $lookup: {
      from: "Inventory",
      localField: "_id",
      foreignField: "product_id",
      as: "product_inventory" 
      } 
    },
    {
      $unwind: "$product_inventory"
    },
    {
      $group: {
        _id: "$product_inventory.location",
        total_value: {
          $sum: {
            $multiply: [
              "$price",
              "$product_inventory.quantity"
            ]
          }
        }
      }
    }
])


// 8. insert data to Orders
db.Orders.insertMany([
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
])


// 9. aggregate Orders (order_id, order_date, total_amount)
db.Orders.aggregate([
  {
    $unwind: "$order_details"
  },
  {
    $lookup: {
      from: "Products",
      localField: "order_details.product_id",
      foreignField: "_id",
      as: "product_info"
    }
  },
  {
    $unwind: "$product_info"
  },
  {
    $group: {
      _id: "$_id",
      order_date: {
        $first: "$order_date"
      },
      total_amount: {
        $sum: {
          $multiply: [
            "$product_info.price",
            "$order_details.quantity"
          ]
        }
      }
    }
  },
  {
    $project: {
      order_id: "$_id",
      order_date: 1,
      total_amount: 1,
      _id: 0
    }
  },
  {
    $sort: {
      order_id: 1
    }
  }
])


// 10. search produk yang belum pernah dipesan
db.Products.aggregate([
  {
    $lookup: {
      from: "Orders",
      localField: "_id",
      foreignField: "order_details.product_id",
      as: "product_info"
    }
  },
  {
    $match: {
      product_info: []
    }
  },
  {
    $project: {
      _id: 0,
      product_name: 1
    }
  }
])