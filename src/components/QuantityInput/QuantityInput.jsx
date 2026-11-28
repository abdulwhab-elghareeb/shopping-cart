export default function QuantityInput({ quantity, setQuantity }) {
  const handleChange = ({ target }) => setQuantity(target.value);

  return (
    <input
      aria-label="Quantity"
      type="number"
      min={1}
      max={99}
      value={quantity}
      onChange={handleChange}
    ></input>
  );
}
