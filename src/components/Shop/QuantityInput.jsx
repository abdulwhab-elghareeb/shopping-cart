export default function QuantityInput({ quantity, handleChange, min, max }) {
  return (
    <input
      aria-label="Quantity"
      type="number"
      value={quantity}
      min={min}
      max={max}
      onChange={handleChange}
      name="quantity"
    ></input>
  );
}
