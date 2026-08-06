// 7. Total nilai inventaris per lokasi gudang (jalankan setelah update.sql).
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
        $group: {
            _id: "$new_inventory.location",
            total_value: {
                $sum: { $multiply: ["$new_inventory.quantity", "$price"] }
            }
        }
    },
    {
        $project: {
            _id: "$_id",
            total_value: {
                $round: ["$total_value", 2]
            }
        }
    },
    {
        $sort: {
            _id: 1
        }
    }
])
