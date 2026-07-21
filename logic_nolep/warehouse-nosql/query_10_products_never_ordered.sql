// 10. Produk yang belum pernah dipesan.
// $lookup dengan foreignField yang menunjuk ke dalam array ("order_details.product_id")
// akan otomatis mencocokkan localField terhadap setiap product_id di dalam array
// order_details pada setiap dokumen Orders.
db.Products.aggregate([
    {
        $lookup: {
            from: "Orders",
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
            product_name: 1
        }
    }
])
