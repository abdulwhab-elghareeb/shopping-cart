import { NavLink } from "react-router";
import styles from "./NavBar.module.css";
import ShoppingCart from "lucide-react/icons/shopping-cart";

export default function NavBar({ productsCount }) {
  const applyActiveStyles = ({ isActive }) =>
    isActive ? styles.active : undefined;

  return (
    <nav className={styles.navBar}>
      <ul className={styles.list}>
        <li>
          <NavLink to="/" className={applyActiveStyles}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/shop" className={applyActiveStyles}>
            Shop
          </NavLink>
        </li>
        <li>
          <NavLink to="/cart" aria-label="Cart" className={applyActiveStyles}>
            <ShoppingCart strokeWidth={1.5} className={styles.shoppingCart} />
            <span aria-label="Current Products Number" aria-live="polite">
              {productsCount}
            </span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
