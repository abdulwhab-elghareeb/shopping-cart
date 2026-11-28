import Layout from "../Layout/Layout";
import CheckoutProduct from "./CheckoutProduct";

export default function CartPage() {
  return (
    <Layout>
      <main>
        <ul>
          <li>
            <CheckoutProduct />
          </li>
        </ul>
      </main>
    </Layout>
  );
}
