// 9. Total amount untuk setiap pesanan (order_id, order_date, total_amount).
db.Orders.aggregate([
    {
        $unwind: "$order_details"
    },
    {
        $lookup: {
            from: "Products",
            localField: "order_details.product_id",
            foreignField: "_id",
            as: "new_order_details"
        }
    },
    {
        $unwind: "$new_order_details"
    },
    {
        $group: {
            _id: { order_id: "$_id", order_date: "$order_date" },
            total_amount: {
                $sum: { $multiply: ["$order_details.quantity", "$new_order_details.price"] }
            }
        }
    },
    {
        $project: {
            _id: 0,
            order_id: "$_id.order_id",
            order_date: "$_id.order_date",
            total_amount: {
                $round: ["$total_amount", 2]
            }
        }
    },
    {
        $sort: {
            order_id: 1
        }
    }
])
