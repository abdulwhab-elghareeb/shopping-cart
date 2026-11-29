import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProductQuantity from "../src/components/Shop/ProductQuantity";

describe("ProductQuantity component", () => {
  it("renders 2 buttons and 1 input", () => {
    render(<ProductQuantity />);
    screen.debug();

    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });

  it("has buttons that decrements/increments the quantity", async () => {
    const callback = vi.fn();
    const user = userEvent.setup();
    render(<ProductQuantity quantity={0} setQuantity={callback} />);

    const incrementBtn = screen.getByText(/increment/i);
    const decrementBtn = screen.getByText(/decrement/i);
    const input = screen.getByRole("spinbutton")

    expect(input).toHaveValue(0)

    await user.click(incrementBtn);
    expect(callback).toHaveBeenCalled();

    await user.click(decrementBtn);
    expect(callback).toHaveBeenCalled();
  });
});
