import CheckoutProduct from "./CheckoutProduct";

export default function CartPage() {
  return (
    <main>
      <h1>Cart</h1>
      <ul>
        <li>
          <CheckoutProduct />
        </li>
      </ul>
    </main>
  );
}
