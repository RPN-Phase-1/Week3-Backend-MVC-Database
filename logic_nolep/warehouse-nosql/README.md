# Warehouse Management System (NoSQL / MongoDB)

Files are split per assignment step so that, run **in this exact order**,
the intermediate query outputs match the assignment's own step-by-step
examples (some queries are meant to run *before* the price update in step
6, others *after*).

**Important:** every `mongosh --file ...` invocation starts a brand new,
independent session. A `use warehouse` inside one file only affects that
one process — it does **not** carry over to the next command you run. So
you must tell `mongosh` which database to use on *every single*
invocation, by passing the database name as a positional argument
(`mongosh warehouse --file ...`). `create_db.sql` is **not** part of this
run sequence — see the "Files" section below for why.

```sh
mongosh warehouse --file create_collections.sql
mongosh warehouse --file insert_products.sql                   # step 2
mongosh warehouse --file query_3_sort_products.sql              # step 3 (uses original price 999.99)
mongosh warehouse --file insert_inventory.sql                   # step 4
mongosh warehouse --file query_5_products_inventory.sql         # step 5
mongosh warehouse --file update_laptop_price.sql                # step 6
mongosh warehouse --file query_7_total_value_per_warehouse.sql  # step 7 (uses updated price)
mongosh warehouse --file insert_orders.sql                      # step 8
mongosh warehouse --file query_9_order_totals.sql                # step 9
mongosh warehouse --file query_10_products_never_ordered.sql     # step 10
```

Passing `warehouse` as the positional argument is what actually selects
(and, on first write, creates) the database — this replaces the need to
run `create_db.sql` as a separate command, since a bare `use warehouse`
by itself has no lasting effect once that session exits.

Alternatively, if you prefer working in a single **interactive** `mongosh`
session (just run `mongosh` with no `--file`, then paste each file's
commands in one after another, or call `load('./file.sql')` for each
file), then `use warehouse` typed once at the top of that session is
enough — the context persists for as long as that session stays open.

## Files

- `create_db.sql` — documentation only, **not run as part of the sequence
  above**. MongoDB has no explicit `CREATE DATABASE` statement (unlike
  SQL); a database only gets created once you actually write a collection
  or document into it. `use warehouse` is the idiomatic MongoDB way to
  express "create/select the warehouse database", kept here just to
  literally answer step 1 (mirroring the SQL version's `CREATE DATABASE
  warehouse;`). Running it standalone via `mongosh --file create_db.sql`
  does nothing lasting, for the same session-scoping reason explained
  above — the actual database selection happens via the `mongosh
  warehouse --file ...` argument on every other command.
- `create_collections.sql` — creates `Products`, `Inventory`, `Orders` (step 1).
  This is what actually creates the `warehouse` database (its first write).
- `insert_products.sql` / `insert_inventory.sql` / `insert_orders.sql` — seed data (steps 2, 4, 8).
- `update_laptop_price.sql` — updates Laptop's price to `1099.99` (step 6).
- `query_3_sort_products.sql` — products sorted by price ascending (step 3).
- `query_5_products_inventory.sql` — `$lookup` joining Products + Inventory (step 5).
- `query_7_total_value_per_warehouse.sql` — total inventory value per location (step 7).
- `query_9_order_totals.sql` — total amount per order (step 9).
- `query_10_products_never_ordered.sql` — products with no matching order (step 10).

## Note on step 7's "expected output"

The assignment's expected output for the per-warehouse inventory value is:

```json
[
  { "_id": "Warehouse A", "total_value": 60999.80 },
  { "_id": "Warehouse B", "total_value": 11999.60 }
]
```

Using the exact data specified in steps 2/4/6, the real totals are:

- Warehouse A (Gudang A): `1099.99 * 50 + 299.99 * 20 = 60999.30`
- Warehouse B (Gudang B): `199.99 * 30 + 149.99 * 40 = 11999.30`

This is the same small arithmetic inconsistency present in the SQL version
of this assignment — the order totals in step 9, by contrast, match the
given data exactly (`2499.97` and `499.97`). The aggregation pipeline in
`query_7_total_value_per_warehouse.sql` is correct for the data as
specified.
