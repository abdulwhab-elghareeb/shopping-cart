import { Link } from "react-router";

export default function ErrorPage() {
  return (
    <section>
      <h1>Route doesn't exist</h1>
      <img width={200} height={200} />
      <Link to="/">Return Home</Link>
    </section>
  );
}
