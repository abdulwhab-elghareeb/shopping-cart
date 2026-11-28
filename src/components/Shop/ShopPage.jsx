import Layout from "../Layout/Layout";
import ProductCard from "./ProductCard";

export default function ShopPage() {
  return (
    <Layout>
      <main>
        <ul>
          <li>
            <ProductCard />
          </li>
        </ul>
      </main>
    </Layout>
  );
}
