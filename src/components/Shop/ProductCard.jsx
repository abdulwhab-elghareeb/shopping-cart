import { useOutletContext } from "react-router";
import { ProductQuantity } from "./ProductQuantity";

export default function ProductCard() {
  const addToCart = useOutletContext();

  return (
    <article>
      <img width={200} height={200} />
      <h3>Product Name</h3>
      <p>
        100<abbr>$</abbr>
      </p>
      <ProductQuantity />
      <button onClick={() => addToCart("hi")}>Add to cart</button>
    </article>
  );
}
