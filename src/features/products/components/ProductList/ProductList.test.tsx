import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import type { Product } from "../../types/product";
import { ProductList } from "./ProductList";
import * as useProductsModule from "../../hooks/useProducts";

const mockProducts: Product[] = [
  {
    id: 1,
    title: "Product 1",
    price: 10.99,
    description: "Description 1",
    category: "Category A",
    image: "https://example.com/1.jpg",
    rating: { rate: 4.5, count: 100 },
  },
  {
    id: 2,
    title: "Product 2",
    price: 20.99,
    description: "Description 2",
    category: "Category B",
    image: "https://example.com/2.jpg",
    rating: { rate: 4.0, count: 50 },
  },
];

describe("ProductList", () => {
  it("displays loading state", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
      isPending: true,
      error: null,
    } as any);

    renderWithProviders(<ProductList />);

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it("displays error state", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: undefined,
      isLoading: false,
      isError: true,
      isPending: false,
      error: new Error("Failed to fetch"),
    } as any);

    renderWithProviders(<ProductList />);

    expect(screen.getByText(/Oops!/i)).toBeInTheDocument();
  });

  it("renders products in a grid when data is loaded", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
      isPending: false,
      error: null,
    } as any);

    renderWithProviders(<ProductList />);

    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
    expect(screen.getByText("Category A")).toBeInTheDocument();
    expect(screen.getByText("Category B")).toBeInTheDocument();
  });

  it("renders ProductDetails for each product", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
      isPending: false,
      error: null,
    } as any);

    renderWithProviders(<ProductList />);

    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(mockProducts.length);
  });
});
