import { useOutletContext } from "react-router";
import ProductQuantity from "./ProductQuantity";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useOutletContext();
  const [quantity, setQuantity] = useState(1);

  return (
    <article>
      <img src={product.image} width={200} height={250} />
      <h3>{product.title}</h3>
      <p>
        {product.price}
        <abbr>$</abbr>
      </p>
      <ProductQuantity quantity={quantity} setQuantity={setQuantity} />
      <button onClick={() => addToCart(product, quantity)}>Add to cart</button>
    </article>
  );
}
