// 5. Gabungan (aggregate) Products + Inventory: nama produk, kuantitas, lokasi.
db.Products.aggregate([
    {
        $lookup: {
            from: "Inventory",
            localField: "_id",
            foreignField: "product_id",
            as: "new_inventory"
        }
    },
    {
        $unwind: "$new_inventory"
    },
    {
        $project: {
            _id: 0,
            product_name: 1,
            quantity: "$new_inventory.quantity",
            location: "$new_inventory.location"
        }
    }
])
