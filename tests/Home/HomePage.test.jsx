import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../../src/components/Home/HomePage";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import routes from "../../src/routes";

describe("HomePage component", () => {
  it("renders an h1, a paragraph, and a link", async () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("paragraph")).toBeInTheDocument();
    expect(screen.getByRole("link")).toBeInTheDocument();
  });

  it("it redirects to shop page when the link is clicked", async () => {
    const user = userEvent.setup();
    render(<RouterProvider router={createMemoryRouter(routes)} />);

    await user.click(screen.getByText(/shop now!/i));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /shop/i,
    );
  });
});
