import { Link } from "react-router";

export default function NavBar({ productsCount }) {
  return (
    <ul>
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
