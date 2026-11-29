import { useState } from "react";
import QuantityInput from "./QuantityInput";

export function ProductQuantity() {
  const [quantity, setQuantity] = useState(1);

  const max = 99;
  const min = 1;
  const isValueInRange = (value) => value >= min && value <= max;

  function handleIncrement() {
    if (isValueInRange(quantity + 1)) {
      setQuantity(quantity + 1);
    } else {
      setQuantity(min);
    }
  }

  function handleDecrement() {
    if (isValueInRange(quantity - 1)) {
      setQuantity(quantity - 1);
    } else {
      setQuantity(max);
    }
  }

  function handleChange({ target }) {
    const value = parseInt(target.value);

    // Otherwise, it won't be possible to the user to change the digit in the tens place
    if (target.value === "") return setQuantity(target.value);
    if (isValueInRange(value)) return setQuantity(value);
  }

  return (
    <>
      <button onClick={handleIncrement}>Increment</button>
      <QuantityInput
        quantity={quantity}
        handleChange={handleChange}
        min={min}
        max={max}
      />
      <button onClick={handleDecrement}>Decrement</button>
    </>
  );
}
