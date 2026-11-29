import { Outlet } from "react-router";
import NavBar from "./Navigation/NavBar";
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => setCart([...cart, product]);

  return (
    <>
      <NavBar cart={cart} />
      <Outlet context={addToCart} />
    </>
  );
}
