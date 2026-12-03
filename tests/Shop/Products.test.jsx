import { describe, it, expect, vi } from "vitest";
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from "@testing-library/react";
import Products from "../../src/components/Shop/Products/Products";

vi.mock("../../src/components/Shop/ProductCard/ProductCard.jsx", () => ({
  default: ({ product }) => <h3>{product.title}</h3>,
}));

window.fetch = vi.fn(() => {
  const product = [
    {
      title: "placeholder",
      id: 1,
    },
  ];

  return Promise.resolve({
    ok: true,
    json: () => Promise.resolve(product),
  });
});

describe("Products component", () => {
  it("renders loading while the api request is in progress", async () => {
    render(<Products />);

    expect(screen.getByLabelText(/loading/i)).toBeInTheDocument();

    await waitForElementToBeRemoved(() => screen.getByLabelText(/loading/i));
  });

  it("renders the product when the api request successes", async () => {
    render(<Products />);

    expect(await screen.findByText("placeholder")).toBeInTheDocument();
  });

  it("renders an error message when the request rejects", async () => {
    window.fetch.mockImplementationOnce(() => {
      return Promise.resolve(Promise.resolve({ ok: false }));
    });

    render(<Products />);

    expect(await screen.findByText("server error")).toBeInTheDocument();
  });
});
