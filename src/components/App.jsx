import "../global-styles/globals.css";

import { Outlet } from "react-router";
import NavBar from "./Navigation/NavBar/NavBar";
import { useState } from "react";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(newProduct, quantity) {
    const newCart = [...cart];
    const repeatedIdx = newCart.findIndex(
      (product) => product.id === newProduct.id,
    );

    if (repeatedIdx !== -1) {
      const newQuantity = quantity + newCart[repeatedIdx].quantity;
      updateQuantity(newCart[repeatedIdx], newQuantity);
    } else {
      newProduct.quantity = quantity;
      newCart.push(newProduct);
    }

    setCart(newCart);
  }

  function updateQuantity(toBeUpdated, newQuantity) {
    if (newQuantity > 99) newQuantity = 99;

    const newCart = [...cart];

    setCart(
      newCart.map((product) => {
        if (product.id === toBeUpdated.id) {
          product.quantity = newQuantity;
        }
        return product;
      }),
    );
  }

  function removeProduct(toBeRemoved) {
    setCart(cart.filter((product) => product.id !== toBeRemoved.id));
  }

  const productsCount = cart.reduce(
    (sum, product) => sum + product.quantity,
    0,
  );

  return (
    <>
      <NavBar productsCount={productsCount} />
      <Outlet context={{ cart, addToCart, updateQuantity, removeProduct }} />
    </>
  );
}
