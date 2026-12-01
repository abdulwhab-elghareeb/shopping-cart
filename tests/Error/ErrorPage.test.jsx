import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, MemoryRouter } from "react-router";
import routes from "../../src/routes";
import * as NavBarModule from "../../src/components/Navigation/NavBar/NavBar";
import ErrorPage from "../../src/components/Error/ErrorPage";

describe("ErrorPage", () => {
  it("renders an h1, an h2 and an img", () => {
    render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 })).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("renders the NavBar", async () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/non-existing-route"],
    });

    const navSpy = vi.spyOn(NavBarModule, "default");

    render(<RouterProvider router={router} />);

    expect(navSpy).toHaveBeenCalled();
  });
});
