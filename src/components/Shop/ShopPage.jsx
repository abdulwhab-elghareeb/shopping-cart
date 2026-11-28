import Layout from "../Layout/Layout";
import ProductCard from "./ProductCard";

export default function ShopPage() {
  return (
    <Layout>
      <main>
        <h1>Shop</h1>
        <ul>
          <li>
            <ProductCard />
          </li>
        </ul>
      </main>
    </Layout>
  );
}
