import useFetchProducts from "../../hooks/useFetchProducts";
import ProductCard from "./ProductCard";

export default function Products() {
  const { products, setProducts, error, loading } = useFetchProducts(
    "https://fakestoreapi.com/products",
  );

  // TODO: show the loading on the cards instead
  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} setProducts={setProducts} />
        </li>
      ))}
    </ul>
  );
}
