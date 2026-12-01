import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ShopPage from "../../src/components/Shop/ShopPage";

describe("ShopPage component", () => {
  it("renders an h1 and a Products component", async () => {
    const spy = vi.spyOn(
      await import("../../src/components/Shop/Products/Products"),
      "default",
    );

    render(<ShopPage />);

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(spy).toHaveBeenCalled();
  });
});
