import CartProducts from "./CartProducts/CartProducts";
import { useOutletContext } from "react-router";
import limitDecimals from "../../utils/limitDecimals";

export default function CartPage() {
  const { cart } = useOutletContext();

  const total = limitDecimals(
    cart.reduce((sum, product) => sum + product.price * product.quantity, 0),
  );

  return (
    <main className="wrapper">
      <h1>Cart</h1>
      {cart.length ? (
        <>
          <CartProducts cart={cart} />
          <p>
            <strong>
              Total: {total}
              <abbr>$</abbr>{" "}
            </strong>
          </p>
        </>
      ) : (
        <h2>Your cart is empty...</h2>
      )}
    </main>
  );
}
