import { productList } from "../expense-tracker/Products/ProductList";
import ProductListReport from "./ProductListReport";
import { useState } from "react";

const CategorySelector = () => {
  const categoryNames = Array.from(new Set(productList.getCategoryNames()));
  const [products, setProducts] = useState(productList.getAll());
  const total = products.reduce((sum, product) => sum + product.cost, 0)

  const handleDelete = (id: number): void => {
    const newProducts = products.filter((p) => p.id !== id);
    setProducts(newProducts);

  };

  const handleCategoryChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ): void => {
    const value = parseInt(e.target.value, 10);
    const allProducts = productList.getAll();

    if (value === 0) {
      // All Category
      setProducts(allProducts);

    } else {
      const newProducts = allProducts.filter((p) => p.category.id === value);
      setProducts(newProducts);
    }
  };

  return (
    <>
      <h2>Filter Categories</h2>
      <select
        className="border-2 border-amber-600 py-1 px-2 hover:border-amber-800 cursor-pointer"
        name="CategorySelector"
        onChange={handleCategoryChange}
      >
        <option value="0">All Category</option>
        {categoryNames.map((categoryName) => (
          <option key={categoryName.id} value={categoryName.id}>
            {categoryName.name}
          </option>
        ))}
      </select>
      <ProductListReport
        products={products}
        total={total}
        handleDelete={handleDelete}
      />
    </>
  );
};

export default CategorySelector;
