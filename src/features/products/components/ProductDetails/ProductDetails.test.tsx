import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import type { Product } from "../../types/product";
import { ProductDetails } from "./ProductDetails";
import { mockProducts } from "@/test-utils/mockProducts";

const mockProduct: Product = mockProducts[0];

describe("ProductDetails", () => {
  it("renders product image with correct alt text", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    const image = screen.getByAltText(mockProduct.title);
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", mockProduct.image);
  });

  it("displays product category", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
  });

  it("displays product title", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    expect(screen.getByText(mockProduct.title)).toBeInTheDocument();
  });

  it("displays product description", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
  });

  it("displays rating with stars and count", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    expect(
      screen.getByText(mockProduct.rating.rate.toString()),
    ).toBeInTheDocument();
    expect(
      screen.getByText(`(${mockProduct.rating.count})`),
    ).toBeInTheDocument();
    expect(screen.getByText("★")).toBeInTheDocument();
  });

  it("displays product price formatted as currency", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    expect(screen.getByText(`$${mockProduct.price}`)).toBeInTheDocument();
  });

  it("renders the AddToCartButton", () => {
    renderWithProviders(<ProductDetails product={mockProduct} />);

    // The button text from AddToCartButton when product is not in cart
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });
});
