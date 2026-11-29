import { useOutletContext } from "react-router";
import CheckoutProduct from "./CheckoutProduct";
import limitDecimals from "../../utils/limitDecimals";

export default function CartPage() {
  const { cart } = useOutletContext();

  const total = limitDecimals(
    cart.reduce((sum, product) => sum + product.price * product.quantity, 0),
  );

  return (
    <main>
      <h1>Cart</h1>
      {cart.length ? (
        <>
          <ul>
            {cart.map((product) => (
              <li key={product.id}>
                <CheckoutProduct product={product} />
              </li>
            ))}
          </ul>

          <p>
            <strong>Total: {total}<abbr>$</abbr> </strong>
          </p>
        </>
      ) : (
        <h2>Your cart is empty...</h2>
      )}
    </main>
  );
}
