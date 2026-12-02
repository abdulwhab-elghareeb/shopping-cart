import useFetchProducts from "../../../hooks/useFetchProducts";
import ProductsLoading from "../../ProductsLoading/ProductsLoading";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./Products.module.css";

export default function Products() {
  const { products, setProducts, error, loading } = useFetchProducts();

  // TODO: show the loading on the cards instead
  if (loading) return <ProductsLoading />;
  if (error) return <p>{error.message}</p>;

  return (
    <ul className={styles.products}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} setProducts={setProducts} />
        </li>
      ))}
    </ul>
  );
}
