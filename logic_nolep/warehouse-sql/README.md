# Warehouse Management System (SQL)

Run the files in this order with `psql`:

```sh
psql -U postgres -h localhost -f create_db.sql
psql -U postgres -h localhost -d warehouse -f create_tables.sql
psql -U postgres -h localhost -d warehouse -f insert_tables.sql
psql -U postgres -h localhost -d warehouse -f update_price.sql
psql -U postgres -h localhost -d warehouse -f queries.sql
psql -U postgres -h localhost -d warehouse -f create_view.sql
```

## Files

- `create_db.sql` — creates the `warehouse` database (step 1).
- `create_tables.sql` — creates `Products`, `Inventory`, `Orders`, `OrderDetails` (step 1).
- `insert_tables.sql` — seed data for all 4 tables (steps 2, 4, 8).
- `update_price.sql` — updates the Laptop price to `1099.99` (step 6).
- `queries.sql` — all the reporting queries (steps 3, 5, 7, 9, 10).
- `create_view.sql` — the `current_stock` view (step 11).

## Note on step 7's "expected output"

The assignment's expected output for the per-warehouse inventory value is:

```
Warehouse A | 60999.80
Warehouse B | 11999.60
```

Using the exact data specified in steps 2/4/6, the real totals are:

- Warehouse A: `1099.99 * 50 + 299.99 * 20 = 60999.30`
- Warehouse B: `199.99 * 30 + 149.99 * 40 = 11999.30`

This looks like a small arithmetic inconsistency in the assignment document
itself (the order totals in step 9, by contrast, match the given data
exactly: `2499.97` and `499.97`). The query in `queries.sql` is correct for
the data as specified.
