import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import routes from "../src/routes";
import userEvent from "@testing-library/user-event";

window.fetch = vi.fn(() => {
  const product = [
    {
      id: 0,
      title: "Baz",
      price: 5,
      image: "http://example.com",
    },
    {
      id: 1,
      title: "Bar",
      price: 6,
      image: "http://example.com",
    },
  ];

  return Promise.resolve({
    ok: true,
    json: () => Promise.resolve(product),
  });
});

describe("App component", () => {
  it("handles adding products to cart correctly", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    const cart = await screen.findByText(/cart/i);
    const [increment1] = screen.getAllByLabelText(/increment/i);
    const [decrement1] = screen.getAllByLabelText(/decrement/i);
    const [quantityInput1, quantityInput2] = screen.getAllByRole("spinbutton");
    const [add1, add2] = screen.getAllByText(/add/i);

    await user.click(increment1);
    expect(quantityInput1).toHaveValue(2);

    await user.click(add1);
    expect(cart).toHaveTextContent(/cart 2/i);

    await user.click(decrement1);
    expect(quantityInput1).toHaveValue(1);

    await user.click(add1);
    expect(cart).toHaveTextContent(/cart 3/i);

    await user.type(quantityInput2, "1");
    expect(quantityInput2).toHaveValue(11);

    await user.click(add2);
    expect(cart).toHaveTextContent(/cart 14/i);
  });

  it("allows updating the quantity or removing the product from cart page", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    const cart = await screen.findByText(/cart/i);
    const [bazProductAdd, barProductAdd] = screen.getAllByText(/add/i);

    await user.click(bazProductAdd);
    await user.click(barProductAdd);
    expect(cart).toHaveTextContent(/cart 2/i);

    await user.click(cart);
    expect(screen.getByText(/baz/i)).toBeInTheDocument();
    expect(screen.getByText(/bar/i)).toBeInTheDocument();

    const [bazCartQuantity] = screen.getAllByRole("spinbutton");
    const [bazIncrement] = screen.getAllByLabelText(/increment/i);
    const [bazRemove] = screen.getAllByText(/remove/i);

    await user.click(bazIncrement);
    expect(bazCartQuantity).toHaveValue(2);
    expect(cart).toHaveTextContent(/cart 3/i);

    await user.click(bazRemove);
    expect(screen.queryByText(/baz/i)).not.toBeInTheDocument();
    expect(cart).toHaveTextContent(/cart 1/i);
  });

  it("caps the product quantity at 99", async () => {
    window.fetch.mockImplementation(() => {
      const product = [
        {
          id: 0,
          title: "Baz",
          price: 5,
          image: "http://example.com",
        },
      ];

      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve(product),
      });
    });

    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    const cart = await screen.findByText(/cart/i);
    const bazProductAdd = screen.getByText(/add/i);
    const bazDecrement = screen.getByLabelText(/decrement/i);

    await user.click(bazDecrement);
    await user.click(bazProductAdd);
    expect(cart).toHaveTextContent(/cart 99/i);

    await user.click(bazProductAdd);
    expect(cart).toHaveTextContent(/cart 99/i);

    await user.click(cart);
    expect(screen.getByText(/baz/i)).toBeInTheDocument();

    const bazCartQuantity = screen.getByRole("spinbutton");
    expect(bazCartQuantity).toHaveValue(99);
  });

  it("switching between pages and deleting and re-adding items don't cause issues", async () => {
    const user = userEvent.setup();
    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    const cart = await screen.findByText(/cart/i);

    await user.click(screen.getByLabelText(/increment/i));
    await user.click(screen.getByText(/add/i));

    await user.click(cart);
    await user.click(screen.getByText(/remove/i));

    const shop = screen.getByText(/shop/i);
    await user.click(shop);

    await user.click(screen.getByLabelText(/increment/i));
    await user.click(screen.getByText(/add/i));

    expect(cart).toHaveTextContent(/cart 2/i);

    await user.click(cart);

    expect(screen.getByText(/baz/i)).toBeInTheDocument();
  });
});
