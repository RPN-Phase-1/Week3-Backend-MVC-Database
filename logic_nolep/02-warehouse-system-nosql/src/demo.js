import { MongoClient, ObjectId } from "mongodb";

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017";
const DB_NAME = "warehouse";

async function main() {
  console.log("=".repeat(60));
  console.log("  ARCANE QUEST: Warehouse Management System (NoSQL)");
  console.log("=".repeat(60));

  const client = new MongoClient(MONGO_URI);
  await client.connect();
  const db = client.db(DB_NAME);
  console.log("\n[OK] Terhubung ke MongoDB\n");

  // ─────────────────────────────────────────────────
  // 2. Insert data ke Products
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 2: Insert data ke Products");
  console.log("-".repeat(40));
  await db.collection("products").deleteMany({});
  await db.collection("products").insertMany([
    { _id: 1, product_name: "Laptop", category: "Elektronik", price: 999.99 },
    { _id: 2, product_name: "Meja Kursi", category: "Perabot", price: 199.99 },
    { _id: 3, product_name: "Printer", category: "Elektronik", price: 299.99 },
    { _id: 4, product_name: "Rak Buku", category: "Perabot", price: 149.99 },
  ]);
  console.log("[OK] 4 products inserted\n");

  // ─────────────────────────────────────────────────
  // 3. Tampilkan produk diurutkan harga ascending
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 3: Produk diurutkan berdasarkan harga (ascending)");
  console.log("-".repeat(40));
  const products = await db
    .collection("products")
    .find({}, { projection: { _id: 0, product_name: 1, price: 1 } })
    .sort({ price: 1 })
    .toArray();
  console.table(products);
  console.log();

  // ─────────────────────────────────────────────────
  // 4. Insert data ke Inventory
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 4: Insert data ke Inventory");
  console.log("-".repeat(40));
  await db.collection("inventory").deleteMany({});
  await db.collection("inventory").insertMany([
    { _id: 1, product_id: 1, quantity: 50, location: "Gudang A" },
    { _id: 2, product_id: 2, quantity: 30, location: "Gudang B" },
    { _id: 3, product_id: 3, quantity: 20, location: "Gudang A" },
    { _id: 4, product_id: 4, quantity: 40, location: "Gudang B" },
  ]);
  console.log("[OK] 4 inventory records inserted\n");

  // ─────────────────────────────────────────────────
  // 5. Aggregate Products & Inventory
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 5: Products + Inventory (nama, quantity, location)");
  console.log("-".repeat(40));
  const inventoryWithProduct = await db
    .collection("products")
    .aggregate([
      {
        $lookup: {
          from: "inventory",
          localField: "_id",
          foreignField: "product_id",
          as: "inventory",
        },
      },
      { $unwind: "$inventory" },
      {
        $project: {
          _id: 0,
          product_name: 1,
          quantity: "$inventory.quantity",
          location: "$inventory.location",
        },
      },
    ])
    .toArray();
  console.table(inventoryWithProduct);
  console.log();

  // ─────────────────────────────────────────────────
  // 6. Update harga Laptop
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 6: Update harga Laptop => 1099.99");
  console.log("-".repeat(40));
  await db
    .collection("products")
    .updateOne({ product_name: "Laptop" }, { $set: { price: 1099.99 } });
  console.log("[OK] Laptop price updated\n");

  // ─────────────────────────────────────────────────
  // 7. Total nilai inventory per gudang
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 7: Total nilai inventory per gudang");
  console.log("-".repeat(40));
  const totalPerGudang = await db
    .collection("products")
    .aggregate([
      {
        $lookup: {
          from: "inventory",
          localField: "_id",
          foreignField: "product_id",
          as: "inventory",
        },
      },
      { $unwind: "$inventory" },
      {
        $group: {
          _id: "$inventory.location",
          total_value: {
            $sum: { $multiply: ["$inventory.quantity", "$price"] },
          },
        },
      },
    ])
    .toArray();
  console.table(totalPerGudang);
  console.log();

  // ─────────────────────────────────────────────────
  // 8. Insert data ke Orders (embedded order_details)
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 8: Insert data ke Orders");
  console.log("-".repeat(40));
  await db.collection("orders").deleteMany({});
  await db.collection("orders").insertMany([
    {
      _id: 1,
      customer_id: 101,
      order_date: new Date("2024-08-12"),
      order_details: [
        { product_id: 1, quantity: 2 },
        { product_id: 3, quantity: 1 },
      ],
    },
    {
      _id: 2,
      customer_id: 102,
      order_date: new Date("2024-08-13"),
      order_details: [
        { product_id: 2, quantity: 1 },
        { product_id: 4, quantity: 2 },
      ],
    },
  ]);
  console.log("[OK] 2 orders inserted\n");

  // ─────────────────────────────────────────────────
  // 9. Total amount per pesanan
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 9: Total amount per pesanan");
  console.log("-".repeat(40));
  const orderTotals = await db
    .collection("orders")
    .aggregate([
      { $unwind: "$order_details" },
      {
        $lookup: {
          from: "products",
          localField: "order_details.product_id",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },
      {
        $group: {
          _id: "$_id",
          order_date: { $first: "$order_date" },
          total_amount: {
            $sum: {
              $multiply: ["$order_details.quantity", "$product.price"],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          order_id: "$_id",
          order_date: 1,
          total_amount: { $round: ["$total_amount", 2] },
        },
      },
      { $sort: { order_id: 1 } },
    ])
    .toArray();
  console.table(orderTotals);
  console.log();

  // ─────────────────────────────────────────────────
  // 10. Produk yang belum pernah dipesan
  // ─────────────────────────────────────────────────
  console.log("-".repeat(40));
  console.log("STEP 10: Produk yang belum pernah dipesan");
  console.log("-".repeat(40));
  const unorderedProducts = await db
    .collection("products")
    .aggregate([
      {
        $lookup: {
          from: "orders",
          let: { product_id: "$_id" },
          pipeline: [
            { $unwind: "$order_details" },
            {
              $match: {
                $expr: {
                  $eq: ["$order_details.product_id", "$$product_id"],
                },
              },
            },
          ],
          as: "orders",
        },
      },
      { $match: { orders: [] } },
      { $project: { _id: 1, product_name: 1 } },
    ])
    .toArray();

  if (unorderedProducts.length === 0) {
    console.log("(Semua produk sudah pernah dipesan)\n");
  } else {
    console.table(unorderedProducts);
    console.log();
  }

  console.log("=".repeat(60));
  console.log("  DEMO SELESAI");

  await client.close();
}

main().catch((err) => {
  console.error("Error:", err.message);
  process.exit(1);
});
