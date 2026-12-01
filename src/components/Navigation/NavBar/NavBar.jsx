import { Link } from "react-router";
import styles from "./NavBar.module.css";
import ShoppingCart from "lucide-react/icons/shopping-cart";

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
        <Link to="/cart" aria-label="Cart Page">
          <ShoppingCart strokeWidth={1.5} className={styles.shoppingCart} />
          {productsCount}
        </Link>
      </li>
    </ul>
  );
}
