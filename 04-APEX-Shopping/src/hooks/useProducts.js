import { useEffect, useState } from "react";
import { getCategories, getProducts } from "../api/storeApi.js";

function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        const productData = await getProducts();
        const categoryData = await getCategories();
        setProducts(productData);
        setCategories(categoryData);
      } catch (loadError) {
        setError("Could not load the product catalog.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  return { products, categories, loading, error };
}

export default useProducts;
