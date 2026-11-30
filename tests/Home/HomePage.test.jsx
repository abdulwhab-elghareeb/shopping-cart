import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "../../src/components/Home/HomePage";

describe("HomePage component", () => {
  it("renders an h1 and an image", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });
});
