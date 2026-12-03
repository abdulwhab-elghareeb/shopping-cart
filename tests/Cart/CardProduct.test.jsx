import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import CartProduct from "../../src/components/Cart/CartProduct/CartProduct";

vi.mock("react-router", () => ({
  useOutletContext: () => ({
    data: {},
  }),
}));

describe("CardProduct component", () => {
  it("displays the values of a product and displays a delete button correctly", () => {
    const product = {
      title: "Something",
      price: 11,
      image: "imageSrc.jpg",
      quantity: 100,
    };

    render(<CartProduct product={product} />);

    expect(screen.getByText(product.title)).toBeInTheDocument();
    expect(
      screen.getByText(new RegExp(product.price, "i")),
    ).toBeInTheDocument();
    expect(
      screen.getByDisplayValue(new RegExp(product.quantity, "i")),
    ).toBeInTheDocument();
    expect(screen.getByRole("img").src).toContain(product.image);
    expect(screen.getByText(/remove/i)).toBeInTheDocument();
  });
});
