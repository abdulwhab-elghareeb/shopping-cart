import { useState, useEffect } from "react";

export default function useFetchProducts() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("https://fakestoreapi.com/products");
        if (!response.ok) {
          throw new Error("server error");
        }
        const productsData = await response.json();

        setProducts(
          productsData.map((product) => {
            return { ...product, quantity: 1 };
          }),
        );
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { products, setProducts, error, loading };
}
