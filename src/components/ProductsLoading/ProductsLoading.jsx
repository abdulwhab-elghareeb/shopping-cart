import { LoaderPinwheel } from "lucide-react";
import styles from "./ProductsLoading.module.css";

export default function ProductsLoading() {
  const prefersReducedMotion = window.matchMedia && window.matchMedia(
    "(prefers-reduced-motion: reduced)",
  );

  return (
    <div className={styles.loader}>
      {prefersReducedMotion.matched ? (
        <p>Loading...</p>
      ) : (
        <LoaderPinwheel
          size="clamp(3rem, 2rem + 10svw, 8rem)"
          strokeWidth={1}
          aria-label="Loading Products"
        ></LoaderPinwheel>
      )}
    </div>
  );
}
