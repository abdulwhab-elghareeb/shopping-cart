import Layout from "../Layout/Layout";
import CheckoutProduct from "./CheckoutProduct";

export default function CartPage() {
  return (
    <Layout>
      <main>
        <h1>Cart</h1>
        <ul>
          <li>
            <CheckoutProduct />
          </li>
        </ul>
      </main>
    </Layout>
  );
}
