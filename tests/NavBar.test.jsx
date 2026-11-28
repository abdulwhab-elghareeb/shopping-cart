import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import NavBar from "../src/components/Navigation/NavBar";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";
import Layout from "../src/components/Layout/Layout";

vi.mock("../src/components/Home/HomePage.jsx", () => {
  return {
    default: () => (
      <Layout>
        <h1>HomePage</h1>
      </Layout>
    ),
  };
});

vi.mock("../src/components/Shop/ShopPage.jsx", () => {
  return {
    default: () => (
      <Layout>
        <h1>ShopPage</h1>
      </Layout>
    ),
  };
});

vi.mock("../src/components/Cart/CartPage.jsx", () => {
  return {
    default: () => (
      <Layout>
        <h1>CartPage</h1>
      </Layout>
    ),
  };
});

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

    const homeLink = screen.getByText(/home$/i);
    const shopLink = screen.getByText(/shop$/i);
    const cartLink = screen.getByText(/cart$/i);

    await user.click(homeLink);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /home/i,
    );

    await user.click(shopLink);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /shop/i,
    );

    await user.click(cartLink);
    waitFor(() =>
      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        /cart/i,
      ),
    );
  });
});
