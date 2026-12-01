import CartProductCard from "../CartProductCard";
import styles from "./CartProducts.module.css";

export default function CartProducts({ cart }) {
  return (
    <ul className={styles.cartProducts}>
      {cart.map((product) => (
        <li key={product.id}>
          <CartProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
