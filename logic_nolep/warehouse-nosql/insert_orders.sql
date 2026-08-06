// 8. Data awal untuk collection Orders (embedded order_details).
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
