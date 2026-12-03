# CampusStore

**Tools to make school cool.** — A mobile campus-essentials browsing app built with **Expo + React Native + TypeScript + Expo Router**, following a 5-milestone progressive syllabus (`assignment-1` → `assignment-5`).

## Theme & Design System
- **Retro Noir Terminal (Dark Mode)** (`#070A09` CRT obsidian canvas, `#0D1311` terminal surface, `#22E584` phosphor green accent, `#FBBF24` amber highlights, `#E2FCEB` text, monospace typography)
- **Archival Paper Terminal (Light Mode)** (`#EFECE4` warm paper canvas, `#F7F5EE` card surface, `#15803D` terminal ink accent, `#B45309` amber ink, `#111814` text)
- Automatically matches the Android/iOS system theme via React Native's `useColorScheme()` and plain typed tokens in `src/theme/tokens.ts`.

## Navigation Flow
```text
Root Stack (src/app/_layout.tsx)
├── (tabs) (src/app/(tabs)/_layout.tsx)
│   ├── index.tsx      → CampusStore Home (header, controlled search preview, 2-col CategoryCard grid)
│   └── explore.tsx    → Explore CampusStore (pickup counter & "Jump to a Category" hyperlinks)
└── category/[id].tsx  → Dynamic Category Detail (2-col FlatList, ListHeaderComponent, ListEmptyComponent, 404 fallback)
```

## Folder Tree
```text
assets/
  images/
    catalog/              # Bundled local PNGs for 4 categories and 12 products
    tabIcons/             # Native tab icons
src/
  app/
    _layout.tsx           # Root Stack navigator
    (tabs)/
      _layout.tsx         # Bottom Tabs (Home, Explore)
      index.tsx           # Home screen
      explore.tsx         # Explore screen
    category/
      [id].tsx            # Dynamic category detail with FlatList
  components/
    CategoryCard.tsx      # Reusable category tile with Pressable & image fallback
    ProductCard.tsx       # Reusable product tile (2-line name, pack size, ₹ price, ADD alert)
  data/
    assets.ts             # Local require(...) image resolver
    categories.ts         # Category type + 4 campus categories
    products.ts           # Product type + 12 campus products
  theme/
    tokens.ts             # Night Owl & Daylight theme tokens
```

## TypeScript Models
```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

## Running on Android Expo Go
```bash
npm install
npx expo start
```
Scan the QR code with **Expo Go** on Android.

## Manual Test Scenarios
1. **Home & Header (A1):** Confirm `CampusStore`, `"Tools to make school cool."`, and `"Main Campus • Student Union"` render cleanly inside safe areas in both Light and Dark system modes.
2. **Search & Category Grid (A2):** Type into the search input to verify `"Searching for: ..."` appears only for non-empty trimmed text and the `Clear` button resets the query. Verify 4 category cards render in a 2-column grid.
3. **Dynamic Routing & Invalid ID (A3):** Tap each category to open `/category/[id]` with the matching Stack title. Navigate to `/category/999` to verify the `"Category not found"` view and Back navigation.
4. **Filtered Products & ADD Alert (A4):** Confirm each category lists only products matching its `categoryId`, displays `₹` prices and pack sizes, and tapping `ADD` triggers a product-specific `"cart is coming soon"` alert.
5. **Two-Column FlatList & Empty State (A5):** Verify 2 cards per row on phone viewports and distinct UI between a valid empty category (`ListEmptyComponent`: `"Shelf Empty"`) and an invalid ID (`"Category not found"`).

## Screenshots
- Add 2 Expo Go Android screenshots here before final submission (Home grid & Category detail `FlatList`).
