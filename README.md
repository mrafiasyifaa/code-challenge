# Product Browser

A React product browser with dependent category, subcategory, and brand filters. Matching products appear in a responsive grid, and the breadcrumb reflects the current selection.

## Features

- Cascading category, subcategory, and brand selectors.
- Filter selections stored in URL query parameters, so they can be bookmarked, shared, and restored after a refresh.
- Reset button clears the product filters.
- Product cards update dynamically as filters change.
- Product data loaded with the Fetch API through a React Router loader.
- Tailwind CSS styling.

## Screenshots

### Initial view

![Product browser with no filters selected](./src/assets/media/init.png)

### Selecting a subcategory

![Subcategory options shown for the selected category](./src/assets/media/combobox.png)

### Breadcrumb

![Breadcrumb showing the selected category, subcategory, and brand](./src/assets/media/breadcrumbs.png)

### URL-persisted selection

![Selected filters reflected in the URL and product grid](./src/assets/media/statepersists.png)

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Checks

```bash
npm run lint
npm run build
```

## Data

Product data is in [`data.json`](./data.json) and is requested from `/data.json` by the route loader.
