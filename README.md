# CampusStore — Assignments 1–4

A1 sets up the static campus Home shell with safe-area spacing, a location header, a search area and category introduction. A2 adds controlled search, conditional preview/clear, five typed campus categories and a reusable `CategoryCard`. A3 replaces the category alert with tabs and one dynamic `/category/[id]` Stack screen. A4 adds a typed fifteen-item product catalogue, a reusable product card, category filtering, and the product-specific ADD placeholder alert.

## Run

```sh
npm install
npx expo start
```

Check category routing and the unknown-ID fallback. Each category must show only products whose `categoryId` matches its category ID; every product ADD alert must name the correct product.

A5 replaces the product `ScrollView` map with a two-column FlatList and adds final empty/invalid states.
