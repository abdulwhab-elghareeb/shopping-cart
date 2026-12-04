import { Link } from "react-router";
import styles from "./ErrorPage.module.css";

export default function ErrorPage() {
  return (
    <section className={styles.errorPage}>
      <h1>This Route doesn't exist...</h1>
      <Link className={styles.homeLink} to="/">
        Back To Homepage
      </Link>
    </section>
  );
}
