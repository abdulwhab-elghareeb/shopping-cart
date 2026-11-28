import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";

vi.mock("../src/components/Home/HomePage.jsx", () => ({
  default: () => <h1>Home</h1>,
}));

describe("ErrorPage", () => {
  it("renders link that redirects to home page", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/non-existing-route"],
    });
    
    const user = userEvent.setup();

    render(<RouterProvider router={router} />);

    const homeLink = screen.getByRole("link");

    await user.click(homeLink);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /Home/i,
    );
  });
});
