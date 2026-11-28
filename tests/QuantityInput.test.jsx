import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuantityInput from "../src/components/QuantityInput/QuantityInput";

describe("QuantityInput component", () => {
  it("renders input with type number", () => {
    render(<QuantityInput />);
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });

  it("it uses the callback and value given as props", async () => {
    const user = userEvent.setup();
    const quantity = 0;
    const quantityFunc = vi.fn();
    render(<QuantityInput quantity={quantity} setQuantity={quantityFunc} />);

    expect(screen.getByRole("spinbutton")).toHaveValue(quantity);
    await user.type(screen.getByRole("spinbutton"), "19");
    expect(quantityFunc).toHaveBeenCalled();
  });
});
