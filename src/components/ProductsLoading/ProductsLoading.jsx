import { LoaderPinwheel } from "lucide-react";
import styles from "./ProductsLoading.module.css";

export default function ProductsLoading() {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduced)",
  );

  return (
    <div className={styles.loader}>
      {prefersReducedMotion.matched ? (
        <p>Loading...</p>
      ) : (
        <LoaderPinwheel
          size="150px"
          strokeWidth={1}
          aria-label="Loading Products"
        ></LoaderPinwheel>
      )}
    </div>
  );
}
