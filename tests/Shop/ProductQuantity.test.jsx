import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductQuantity from "../../src/components/Shop/ProductQuantity/ProductQuantity";

describe("ProductQuantity component", () => {
  it("renders two buttons and one input", () => {
    render(<ProductQuantity />);

    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });

  it("has buttons that decrements/increments the quantity", async () => {
    let counter = 3;
    const callback = vi.fn((newCounter) => (counter = newCounter));

    const user = userEvent.setup();
    render(<ProductQuantity quantity={counter} setQuantity={callback} />);

    const incrementBtn = screen.getByLabelText(/increment/i);
    const decrementBtn = screen.getByLabelText(/decrement/i);
    const input = screen.getByRole("spinbutton");

    expect(input).toHaveValue(3);

    await user.click(incrementBtn);
    expect(counter).toBe(4);

    // the buttons only know the initial counter value which is 3, even if it did update
    await user.click(decrementBtn);
    expect(counter).toBe(2);
  });

  it("returns to the min value if the value exceeds the max", async () => {
    let counter = 4;
    const callback = vi.fn((newCounter) => (counter = newCounter));

    const user = userEvent.setup();
    render(
      <ProductQuantity
        quantity={counter}
        setQuantity={callback}
        max={4}
        min={2}
      />,
    );

    const incrementBtn = screen.getByLabelText(/increment/i);

    await user.click(incrementBtn);
    expect(counter).toBe(2);
  });

  it("returns to the max value if the value exceeds the min", async () => {
    let counter = 2;
    const callback = vi.fn((newCounter) => (counter = newCounter));

    const user = userEvent.setup();
    render(
      <ProductQuantity
        quantity={counter}
        setQuantity={callback}
        max={4}
        min={2}
      />,
    );

    const decrementBtn = screen.getByLabelText(/decrement/i);

    await user.click(decrementBtn);
    expect(counter).toBe(4);
  });
});
