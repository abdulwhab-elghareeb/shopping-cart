import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import NavBar from "../../src/components/Navigation/NavBar";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import routes from "../../src/routes";
import userEvent from "@testing-library/user-event";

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

  it("redirects to the correct paths", async () => {
    const router = createMemoryRouter(routes);
    const user = userEvent.setup();

    
    const homeSpy = vi.spyOn(
      await import("../../src/components/Home/HomePage"),
      "default",
    );

    const shopSpy = vi.spyOn(
      await import("../../src/components/Shop/ShopPage"),
      "default",
    );
    
    const cartSpy = vi.spyOn(
      await import("../../src/components/Cart/CartPage"),
      "default",
    );
    
    render(<RouterProvider router={router} />);

    const homeLink = screen.getByText(/home/i);
    const shopLink = screen.getByText(/shop/i);
    const cartLink = screen.getByText(/cart/i);

    await user.click(homeLink);
    waitFor(() => expect(homeSpy).toHaveBeenCalled());

    await user.click(shopLink);
    waitFor(() => expect(shopSpy).toHaveBeenCalled());

    await user.click(cartLink);
    waitFor(() => expect(cartSpy).toHaveBeenCalled());
  });
});
