# CampusStore — Assignments 1–2

## Assignment 1 — Home foundation
The static Home shows CampusStore, a class-ready tagline, campus pickup location, search area and a short category introduction. It uses `SafeAreaView`, `ScrollView`, React Native `Text`/`View`, Flexbox, and `StyleSheet`.

## Assignment 2 — Interactive home and categories
Search is controlled with `useState`. Clear and search-preview rendering are conditional. Five original campus categories come from `src/data/categories.ts` and render through a typed reusable `CategoryCard`. Tapping a category shows its name in a placeholder alert; navigation is added in A3.

## Run and check

```sh
npm install
npx expo start
```

Check that search preview follows trimmed non-empty text, Clear appears only after typing, and each category alert names the selected card. On a small phone, the two/three-column category grid should wrap without clipping.
