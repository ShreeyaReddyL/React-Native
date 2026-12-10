# CampusStore — Assignments 1–5

CampusStore Home keeps the original student essentials theme through the first five milestones. A1 sets up the static safe-area home screen; A2 adds the controlled search preview and reusable category cards; A3 introduces Home/Explore tabs and one dynamic category Stack route; A4 adds typed campus product data and reusable cards; A5 renders filtered products in a two-column FlatList with a header, valid empty state, and a separate unknown-category view. ADD remains a product-specific placeholder alert.

## Run

```sh
npm install
npx expo start
```

## A5 checks

- Open each category and confirm only matching products render.
- Each populated row has two equally sized cards; an odd final row reserves a visual-only cell and the count remains real.
- A valid category with no products shows the empty-catalogue message. An unknown ID shows Category not found.
- Search preview, clear, tabs and Back continue to work.
