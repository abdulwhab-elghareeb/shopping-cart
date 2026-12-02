import { LoaderPinwheel } from "lucide-react";
import styles from "./ProductsLoading.module.css";

export default function ProductsLoading() {
  return (
    <div className={styles.loader}>
      <LoaderPinwheel
        size="150px"
        strokeWidth={1}
        aria-label="Loading Products"
      ></LoaderPinwheel>
    </div>
  );
}
