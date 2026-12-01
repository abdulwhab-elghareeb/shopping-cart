import { useOutletContext } from "react-router";
import ProductQuantity from "../Shop/ProductQuantity/ProductQuantity";
import curry from "../../utils/curry";

export default function CheckoutProduct({ product }) {
  const { updateQuantity, removeProduct } = useOutletContext();
  const curriedUpdate = curry(updateQuantity);

  return (
    <article>
      <img src={product.image} width={60} height={60} />
      <p>{product.title}</p>
      <p>
        Price: {product.price}
        <abbr>$</abbr>
      </p>
      <p>Quantity: {product.quantity}</p>
      <ProductQuantity
        quantity={product.quantity}
        setQuantity={curriedUpdate(product)}
      />
      <button onClick={() => removeProduct(product)}>Remove</button>
    </article>
  );
}
