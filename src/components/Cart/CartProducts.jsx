import CartProductCard from "./CartProductCard";

export default function CartProducts({ cart }) {
  return (
    <ul>
      {cart.map((product) => (
        <li key={product.id}>
          <CartProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
