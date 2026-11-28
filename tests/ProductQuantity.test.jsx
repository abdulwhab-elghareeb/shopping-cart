import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductQuantity } from "../src/components/Shop/ProductQuantity";

describe("ProductQuantity component", () => {
  it("renders 2 buttons and 1 input", () => {
    render(<ProductQuantity />);

    expect(screen.getAllByRole("button")).toHaveLength(2);
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });

  it("has buttons that decrements/increments the quantity", async () => {
    const user = userEvent.setup();
    render(<ProductQuantity />);

    const incrementBtn = screen.getByText(/increment/i);
    const decrementBtn = screen.getByText(/decrement/i);
    const input = screen.getByRole("spinbutton");
    const oldQuantity = parseInt(input.value);

    await user.click(incrementBtn);
    expect(input).toHaveValue(oldQuantity + 1);

    await user.click(decrementBtn);
    expect(input).toHaveValue(oldQuantity);
  });
});
