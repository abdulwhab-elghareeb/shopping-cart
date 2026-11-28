import { ProductQuantity } from "./ProductQuantity";

export default function ProductCard() {
  return (
    <article>
      <img width={200} height={200} />
      <h3>Product Name</h3>
      <p>
        100<abbr>$</abbr>
      </p>
      <ProductQuantity />
      <button>Add to cart</button>
    </article>
  );
}
