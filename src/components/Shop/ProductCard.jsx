import { useOutletContext } from "react-router";
import { ProductQuantity } from "./ProductQuantity";

export default function ProductCard({ product }) {
  const addToCart = useOutletContext();

  return (
    <article>
      <img src={product.image} width={200} height={250} />
      <h3>{product.title}</h3>
      <p>
        {product.price}
        <abbr>$</abbr>
      </p>
      <ProductQuantity />
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </article>
  );
}
