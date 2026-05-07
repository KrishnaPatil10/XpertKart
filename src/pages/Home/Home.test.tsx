import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/features/products/components/ProductList", () => ({
  ProductList: () => <div data-testid="product-list">Product list</div>,
}));

import Home from "./Home";

describe("Home page", () => {
  it("renders the ProductList component", () => {
    render(<Home />);

    expect(screen.getByTestId("product-list")).toBeInTheDocument();
    expect(screen.getByText(/Product list/i)).toBeInTheDocument();
  });
});
