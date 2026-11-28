import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NavBar from "../src/components/Navigation/NavBar";
import { MemoryRouter } from "react-router";

describe("NavBar component", () => {
  it("renders list with 3 links", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );

    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });

  it("targets the correct paths", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );

    const homeLink = screen.getByText(/home/i);
    const shopLink = screen.getByText(/shop/i);
    const cartLink = screen.getByText(/cart/i);

    expect(homeLink.href.endsWith("/")).toBe(true);
    expect(shopLink.href.endsWith("shop")).toBe(true);
    expect(cartLink.href.endsWith("cart")).toBe(true);
  });
});
