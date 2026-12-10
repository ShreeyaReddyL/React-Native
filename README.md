# CampusStore — Assignments 1–8

A1–A5 build one Expo/React Native browsing app: the CampusStore home, controlled search and category grid, tab/Stack navigation, typed products, reusable cards and the two-column FlatList. The A5 catalogue is still local.

A6 adds the relational schema and enabled RLS. A7 adds a repeatable five-category/fifteen-product campus seed and SQL exercises. A8 adds `database/permissions.sql`, which grants client SELECT only and creates RLS SELECT policies without write policies. The Postman collection at `postman/CampusStore.postman_collection.json` has GET categories, GET products, filtered/sorted product reads, and a same-price PATCH that should be denied. Fill its placeholders only in a local Postman environment; do not commit the key.

Run `database/schema.sql`, `database/seed.sql`, then `database/permissions.sql` in your own development Supabase project after inspecting existing tables, grants and policies. In Postman set the project URL, publishable key, a real category/product ID, and that product's unchanged price. Verify GET responses, the PATCH denial, and that the row remains unchanged. Do not use the database password or service-role key.

At this checkpoint the app still reads the A5 local arrays. A9 changes Home categories to Supabase live reads, then A10 changes category products to live reads and removes catalogue arrays.
