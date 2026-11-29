import Products from "./Products";
import useFetch from "../../hooks/useFetch";

export default function ShopPage() {
  const [products, error, loading] = useFetch(
    "https://fakestoreapi.com/products",
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;
  
  return (
    <main>

      <h1>Shop</h1>
      <Products products={products} />
    </main>
  );
}
