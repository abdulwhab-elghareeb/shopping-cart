import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CartProducts from "../../src/components/Cart/CartProducts/CartProducts";

describe("CardProducts component", () => {
  it("renders the cart as a list of CartProductCard components", async () => {
    const cart = [
      {
        id: 0,
      },
      {
        id: 1,
      },
    ];

    const spy = vi
      .spyOn(
        await import("../../src/components/Cart/CartProduct/CartProduct"),
        "default",
      )
      .mockImplementation(() => null);

    render(<CartProducts cart={cart} />);

    expect(screen.getByRole("list").children).toHaveLength(2);
    expect(spy).toHaveBeenCalledWith({ product: cart[0] }, undefined);
    expect(spy).toHaveBeenCalledTimes(2);
  });
});
