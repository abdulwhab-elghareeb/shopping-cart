import { useOutletContext } from "react-router";
import ProductQuantity from "../ProductQuantity/ProductQuantity";
import { useState } from "react";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const { addToCart } = useOutletContext();
  const [quantity, setQuantity] = useState(1);

  return (
    <article className={styles.productCard}>
      <img
        src={product.image}
        width={380}
        height={230}
        alt={product.altText}
        className={styles.img}
      />
      <h3>{product.title}</h3>
      <p className={styles.shopProductPrice}>
        <strong>
          <span>Price</span>
          {product.price}
          <abbr>$</abbr>
        </strong>
      </p>
      <ProductQuantity quantity={quantity} setQuantity={setQuantity} />
      <button
        className={styles.addToCart}
        onClick={() => addToCart(product, quantity)}
      >
        Add to cart
      </button>
    </article>
  );
}
