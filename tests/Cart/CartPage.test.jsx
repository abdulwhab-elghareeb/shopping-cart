import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CartPage from "../../src/components/Cart/CartPage.jsx";
import * as reactRouter from "react-router";

vi.mock("react-router", () => ({
  useOutletContext: () => ({
    cart: [
      { title: "foo", price: 20, quantity: 2 },
      { title: "bar", price: 30, quantity: 3 },
    ],
  }),
}));

describe("CartPage component", async () => {
  const contextSpy = vi.spyOn(reactRouter, "useOutletContext");
  const productsSpy = vi.spyOn(
    await import("../../src/components/Cart/CartProducts/CartProducts.jsx"),
    "default",
  );

  it("always renders an h1", () => {
    render(<CartPage />);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it("displays a message to the user when the cart is empty", () => {
    contextSpy.mockImplementationOnce(() => ({ cart: [] }));
    render(<CartPage />);

    expect(screen.getByText(/your cart is empty/i));
  });

  it("renders the products correctly if the cart is not empty", () => {
    render(<CartPage />);

    const totalPrice = 20 * 2 + 30 * 3;

    // Checking if CartPage passes the cart to CardProducts
    expect(productsSpy).toHaveBeenCalledWith(contextSpy(), undefined);
    expect(screen.getByText(new RegExp(totalPrice, "i"))).toBeInTheDocument();
  });
});
