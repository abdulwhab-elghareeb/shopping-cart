import { Link } from "react-router";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <header className={styles.homePage}>
      <h1>Exorb</h1>
      <p>A Shop You Don't Want To Buy From</p>

      <Link to="/shop" className={styles.shopLink}>
        Shop Now!
      </Link>
    </header>
  );
}
