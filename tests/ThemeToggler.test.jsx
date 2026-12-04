import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ThemeToggler from "../src/components/ThemeToggler/ThemeToggler";
import userEvent from "@testing-library/user-event";

window.document.startViewTransition = vi.fn((callback) => callback());

describe("ThemeToggler component", () => {
  it("renders a button to toggle theme", () => {
    render(<ThemeToggler />);
    expect(screen.getByLabelText(/theme/i)).toBeInTheDocument();
    screen.debug();
  });

  it("toggles the theme when clicked", async () => {
    const user = userEvent.setup();
    render(<ThemeToggler />);

    const btn = screen.getByRole("button");

    expect(btn.ariaLabel).toBe("light theme");
    expect(btn.dataset.theme).toBe("light");
    await user.click(btn);
    expect(btn.ariaLabel).toBe("dark theme");
    expect(btn.dataset.theme).toBe("dark");
  });
});
