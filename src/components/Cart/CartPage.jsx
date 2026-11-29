import { useOutletContext } from "react-router";
import CheckoutProduct from "./CheckoutProduct";

export default function CartPage() {
  const { cart } = useOutletContext();

  return (
    <main>
      <h1>Cart</h1>
      <ul>
        {cart.map((product) => (
          <li key={product.id}>
            <CheckoutProduct product={product} />
          </li>
        ))}
      </ul>
    </main>
  );
}
