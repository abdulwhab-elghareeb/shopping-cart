import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, MemoryRouter } from "react-router";
import routes from "../../src/routes";
import ErrorPage from "../../src/components/Error/ErrorPage";
import userEvent from "@testing-library/user-event";

describe("ErrorPage", () => {
  it("renders an h1 and a link", () => {
    render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("link")).toBeInTheDocument();
  });

  it("renders the NavBar", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, {
      initialEntries: ["/non-existing-route"],
    });

    render(<RouterProvider router={router} />);

    await user.click(screen.getByRole("link"));
    expect(screen.getByText(/exorb/i)).toBeInTheDocument();
  });
});
