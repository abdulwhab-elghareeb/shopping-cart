import QuantityInput from "../QuantityInput/QuantityInput";
import ChevronRight from "lucide-react/icons/chevron-right";
import ChevronLeft from "lucide-react/icons/chevron-left";
import styles from "./ProductQuantity.module.css";

export default function ProductQuantity({
  quantity,
  setQuantity,
  min = 1,
  max = 99,
  className,
}) {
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
    <div className={styles.productQuantity + " " + className}>
      <button onClick={handleDecrement} aria-label="Decrement">
        <ChevronLeft />
      </button>

      <QuantityInput
        quantity={quantity}
        handleChange={handleChange}
        min={min}
        max={max}
      />

      <button onClick={handleIncrement} aria-label="Increment">
        <ChevronRight />
      </button>
    </div>
  );
}
