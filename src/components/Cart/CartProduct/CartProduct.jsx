import { useOutletContext } from "react-router";
import ProductQuantity from "../../Shop/ProductQuantity/ProductQuantity";
import curry from "../../../utils/curry";
import limitDecimals from "../../../utils/limitDecimals";
import styles from "./CartProduct.module.css";

export default function CartProduct({ product }) {
  const { updateQuantity, removeProduct } = useOutletContext();
  const curriedUpdate = curry(updateQuantity);
  const productTotal = limitDecimals(product.price * product.quantity);

  return (
    <>
      <article className={styles.cartProduct}>
        <img
          className={styles.img}
          src={product.image}
          width={120}
          height={120}
          alt={product.altText}
        />
        <div className={styles.productInfo}>
          <p>
            <strong>{product.title}</strong>
          </p>
          <p className={styles.quantity}>Quantity: {product.quantity}</p>
        </div>
        <div className={styles.controllers}>
          <p className={styles.price}>
            <strong>
              <span>Product Price</span>
              {productTotal}
              <abbr>$</abbr>
            </strong>
          </p>
          <ProductQuantity
            quantity={product.quantity}
            setQuantity={curriedUpdate(product)}
          />
          <button
            className={styles.remove}
            onClick={() => removeProduct(product)}
          >
            Remove
          </button>
        </div>
      </article>
      <hr className={styles.hr} />
    </>
  );
}
