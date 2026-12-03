import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import NavBar from "../../src/components/Navigation/NavBar/NavBar";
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

    render(<RouterProvider router={router} />);

    await user.click(screen.getByText(/home/i));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /placeholder/i,
    );

    await user.click(screen.getByText(/shop/i));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /shop/i,
    );

    await user.click(screen.getByLabelText(/cart/i));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /cart/i,
    );
  });
});
