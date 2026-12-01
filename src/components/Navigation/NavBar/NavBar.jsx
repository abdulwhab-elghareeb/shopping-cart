import { Link } from "react-router";
import styles from "./NavBar.module.css";

export default function NavBar({ productsCount }) {
  return (
    <ul className={styles.navBar}>
      <li>
        <Link to="/">Home</Link>
      </li>
      <li>
        <Link to="/shop">Shop</Link>
      </li>
      <li>
        <Link to="/cart">Cart {productsCount}</Link>
      </li>
    </ul>
  );
}
