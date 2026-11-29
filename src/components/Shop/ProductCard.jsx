import { useOutletContext } from "react-router";
import { ProductQuantity } from "./ProductQuantity";

export default function ProductCard({ product, setProducts }) {
  const addToCart = useOutletContext();

  const setQuantity = (newQuantity) => {
    setProducts((ps) =>
      ps.map((p) =>
        p.id === product.id ? { ...p, quantity: newQuantity } : p,
      ),
    );
  };

  return (
    <article>
      <img src={product.image} width={200} height={250} />
      <h3>{product.title}</h3>
      <p>
        {product.price}
        <abbr>$</abbr>
      </p>
      <ProductQuantity quantity={product.quantity} setQuantity={setQuantity} />
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  );
}
