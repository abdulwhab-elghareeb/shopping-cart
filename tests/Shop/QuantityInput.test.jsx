import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuantityInput from "../../src/components/Shop/QuantityInput/QuantityInput";

describe("QuantityInput component", () => {
  it("renders input with type number", () => {
    render(<QuantityInput />);
    expect(screen.getByRole("spinbutton")).toBeInTheDocument();
  });

  it("it uses the callback and its props correctly", async () => {
    const user = userEvent.setup();
    const quantity = 1;
    const quantityFunc = vi.fn();
    render(
      <QuantityInput
        quantity={quantity}
        handleChange={quantityFunc}
        min={1}
        max={2}
      />,
    );

    const input = screen.getByRole("spinbutton");

    expect(input).toHaveValue(quantity);

    await user.type(input, "3");
    expect(quantityFunc).toHaveBeenCalled();
    expect(input).toHaveValue(1);

    await user.type(input, "0");
    expect(input).toHaveValue(1);
  });
});
