import {
  createBrowserRouter,
  RouterProvider,
  useLoaderData,
  useSearchParams,
} from "react-router-dom";
import { createRoot } from "react-dom/client";
import "./index.css";


async function loadRootData() {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const response = await fetch("/data.json");
  if (!response.ok) {
    throw new Error(`Failed to load product data: ${response.status}`);
  }
  return response.json();
}

export function Root() {

  const [searchParams, setSearchParams] = useSearchParams();
  const { categories, subCategories, brands, products } = useLoaderData();
  const requestedCategoryId = searchParams.get("category") ?? "";
  const categoryId = categories.some(
    (category) => category.id === requestedCategoryId,
  )
  ? requestedCategoryId
  : "";
  const requestedSubCategoryId = searchParams.get("subcategory") ?? "";
  const subCategoryId =
  subCategories.find(
    (subCategory) =>
      subCategory.id === requestedSubCategoryId &&
      subCategory.categoryId === categoryId,
  )?.id ?? "";  
  
  const requestedBrandId = searchParams.get("brand") ?? "";
  const brandId =
    brands.find(
      (brand) =>
        brand.id === requestedBrandId && brand.subCategoryId === subCategoryId,
    )?.id ?? "";

  const availableSubCategories = subCategories.filter(
    (subCategory) => subCategory.categoryId === categoryId,
  );
  const availableBrands = brands.filter(
    (brand) => brand.subCategoryId === subCategoryId,
  );
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );
  const selectedSubCategory = subCategories.find(
    (subCategory) => subCategory.id === subCategoryId,
  );
  const selectedBrand = brands.find((brand) => brand.id === brandId);
  const breadcrumbItems = [
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
  ].filter(Boolean);
  const visibleProducts = products.filter((product) => {
    const brand = brands.find((item) => item.id === product.brandId);
    const subCategory = subCategories.find(
      (item) => item.id === brand?.subCategoryId,
    );

    return (
      brand &&
      subCategory &&
      (!categoryId || subCategory.categoryId === categoryId) &&
      (!subCategoryId || brand.subCategoryId === subCategoryId) &&
      (!brandId || brand.id === brandId)
    );
  });

  function updateSelection(key, value, toReset = []){
    const newSearchParams = new URLSearchParams(searchParams);

    if (value) {
      newSearchParams.set(key, value);
    }else{
      newSearchParams.delete(key);
    }

    toReset.forEach((param) => newSearchParams.delete(param));
    setSearchParams(newSearchParams);
  }

  function resetFilters(){
    const newSearchParams = new URLSearchParams(searchParams);

    ["category", "subcategory", "brand"].forEach((param) => {
      newSearchParams.delete(param);
    });

    setSearchParams(newSearchParams);
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">
        Browse products
      </h1>
      <section
        aria-label="product filters"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Category
          <select
            name="category" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            value={categoryId}
            onChange={(event) => {
              updateSelection("category", event.target.value, ["subcategory", "brand"]);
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
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Subcategory
          <select
            name="subcategory" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
            value={subCategoryId}
            disabled={!categoryId}
            onChange={(event) => {
              updateSelection("subcategory", event.target.value, ["brand"]);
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
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Brand
          <select
            name="brand" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
            value={brandId}
            disabled={!subCategoryId}
            onChange={(event) => updateSelection("brand", event.target.value)}
          >
            <option value="">Select a brand</option>
            {availableBrands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
      </section>
      <button
        type="button"
        onClick={resetFilters}
        disabled={!categoryId && !subCategoryId && !brandId}
        className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm outline-none transition hover:bg-slate-50 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400">

        X
      </button>
      <nav aria-label="breadcrumb" className="product-breadcrumb my-6">
        <ol className="flex min-h-6 flex-wrap items-center gap-2 text-sm text-slate-500">
          {breadcrumbItems.length > 0 ? (
            breadcrumbItems.map((item, index) => (
              <li key={item.id} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                <span
                  aria-current={
                    index === breadcrumbItems.length - 1 ? "page" : undefined
                  }
                  className={
                    index === breadcrumbItems.length - 1
                      ? "font-medium text-slate-900"
                      : undefined
                  }
                >
                  {item.name}
                </span>
              </li>
            ))
          ) : (
            <li>All products</li>
          )}
        </ol>
      </nav>
      <section aria-label="products">
        {visibleProducts.length > 0 ? (
          <ul
            aria-live="polite"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProducts.map((product) => (
              <li
                key={product.id}
                className="flex aspect-square items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-center text-lg font-semibold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                {product.name}
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
            No products found.
          </p>
        )}
      </section>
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
