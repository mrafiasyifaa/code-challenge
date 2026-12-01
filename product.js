import {
  createBrowserRouter,
  RouterProvider,
  useLoaderData,
} from "react-router-dom";
import { useState } from "react";
import { createRoot } from "react-dom/client";

async function loadRootData() {
  const response = await fetch("/data.json");
  if (!response.ok) {
    throw new Error(`Failed to load product data: ${response.status}`);
  }
  return response.json();
}

function Root() {
  const { categories, subCategories, brands, products } = useLoaderData();
  const [categoryId, setCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [productId, setProductId] = useState("");

  const availableSubCategories = subCategories.filter(
    (subCategory) => subCategory.categoryId === categoryId,
  );
  const availableBrands = brands.filter(
    (brand) => brand.subCategoryId === subCategoryId,
  );
  const availableProducts = products.filter(
    (product) => product.brandId === brandId,
  );
  const selectedProduct = products.find((product) => product.id === productId);

  return (
    <main>
      <h1>Browse products</h1>
      <div>
        <label>
          Category
          <select
            value={categoryId}
            onChange={(event) => {
              setCategoryId(event.target.value);
              setSubCategoryId("");
              setBrandId("");
              setProductId("");
            }}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        {" > "}
        <label>
          Subcategory
          <select
            value={subCategoryId}
            disabled={!categoryId}
            onChange={(event) => {
              setSubCategoryId(event.target.value);
              setBrandId("");
              setProductId("");
            }}
          >
            <option value="">Select a subcategory</option>
            {availableSubCategories.map((subCategory) => (
              <option key={subCategory.id} value={subCategory.id}>
                {subCategory.name}
              </option>
            ))}
          </select>
        </label>
        {" > "}
        <label>
          Brand
          <select
            value={brandId}
            disabled={!subCategoryId}
            onChange={(event) => {
              setBrandId(event.target.value);
              setProductId("");
            }}
          >
            <option value="">Select a brand</option>
            {availableBrands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
        {" > "}
        <label>
          Product
          <select
            value={productId}
            disabled={!brandId}
            onChange={(event) => setProductId(event.target.value)}
          >
            <option value="">Select a product</option>
            {availableProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      {selectedProduct && (
        <p>
          {selectedProduct.name} - {selectedProduct.price.toLocaleString()}
        </p>
      )}
    </main>
  );
}

let router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    loader: loadRootData,
  },
]);

const root = document.getElementById("root");
if (!root) {
  throw new Error('Missing element with id "root".');
}

createRoot(root).render(<RouterProvider router={router} />);
