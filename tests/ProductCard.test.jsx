import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductCard from "../src/components/Shop/ProductCard";

// Mock the useOutletContext function
vi.mock(import("react-router"), async (importOriginal) => {
  const originalModule = await importOriginal();
  return {
    ...originalModule,
    useOutletContext: () => ({
      data: {
        addToCart: vi.fn(),
      },
    }),
  };
});

describe("ProductCard component", () => {
  it("displays the values of a product correctly", () => {
    const product = {
      title: "Something",
      price: 11,
      image: "imageSrc.jpg",
      quantity: 100,
    };

    render(<ProductCard product={product} />);

    expect(screen.getByText(product.title)).toBeInTheDocument();
    expect(screen.getByText(product.price)).toBeInTheDocument();
    expect(screen.getByRole("img").src).toContain(product.image);
  });

  it("changes the quantity correctly", async () => {
    const user = userEvent.setup();
    render(<ProductCard product={{}} />);

    expect(screen.getByDisplayValue(1)).toBeInTheDocument();

    await user.click(screen.getByText(/increment/i));
    expect(screen.getByDisplayValue(2)).toBeInTheDocument();

    await user.click(screen.getByText(/decrement/i));
    expect(screen.getByDisplayValue(1)).toBeInTheDocument();
  });
});
