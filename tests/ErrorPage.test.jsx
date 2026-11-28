import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ErrorPage from "../src/components/Error/ErrorPage";

describe("ErrorPage", () => {
  it("renders link that redirects to home page", () => {
    render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>,
    );

    const homeLink = screen.getByRole("link");
    expect(homeLink.href.endsWith("/")).toBe(true);
  });
});
