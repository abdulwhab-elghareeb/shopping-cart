import NavBar from "../Navigation/NavBar/NavBar";

export default function ErrorPage() {
  return (
    <section>
      <h1>This Route doesn't exist...</h1>
      <h2>All available routes are:</h2>
      <NavBar />
      <img width={200} height={200} />
    </section>
  );
}
