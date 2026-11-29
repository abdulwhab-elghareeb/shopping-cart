import { Link } from "react-router";

export default function NavBar({ cart = [] }) {
  const productsCount = cart.reduce(
    (sum, product) => sum + product.quantity,
    0,
  );
  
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
