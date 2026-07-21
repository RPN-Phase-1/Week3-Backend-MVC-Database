# Warehouse Management System (NoSQL - MongoDB)

Runnable demo dengan Bun + MongoDB.

## Cara Menjalankan

```bash
# 1. Start MongoDB + jalankan demo
bun start

# 2. atau manual:
docker compose up -d
bun run src/demo.ts

# 3. Stop MongoDB
bun run stop
```

## Cara Kerja Demo

`src/demo.ts` akan:

| Step | Deskripsi |
|------|-----------|
| 2 | Insert 4 products |
| 3 | Tampilkan produk diurutkan harga ascending |
| 4 | Insert 4 inventory records |
| 5 | Aggregate Products + Inventory |
| 6 | Update harga Laptop → 1099.99 |
| 7 | Hitung total nilai inventory per gudang |
| 8 | Insert 2 orders dengan embedded order_details |
| 9 | Hitung total amount per pesanan |
| 10 | Cari produk yang belum pernah dipesan |

## File Reference

- `queries.mongodb.js` — Raw MongoDB queries (bisa dijalankan di mongosh)
- `src/demo.ts` — Bun script yang menjalankan semua query dan menampilkan hasil
- `docker-compose.yml` — MongoDB container
