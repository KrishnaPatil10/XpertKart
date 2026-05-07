import { screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import type { Product } from "../../types/product";
import { AddToCartButton } from "./AddToCartButton";
import * as cartStoreModule from "@/store/cartStore";
import { mockProducts } from "@/test-utils/mockProducts";

const mockProduct: Product = mockProducts[0];

describe("AddToCartButton", () => {
  let mockState: any;

  beforeEach(() => {
    vi.clearAllMocks();

    mockState = {
      items: [],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    };

    vi.spyOn(cartStoreModule, "useCartStore").mockImplementation(
      (selector?: any) => {
        if (typeof selector === "function") {
          return selector(mockState);
        }
        return mockState;
      },
    );
  });

  it("renders Add to Cart button when product is not in cart", () => {
    renderWithProviders(<AddToCartButton product={mockProduct} />);

    const addToCartButton = screen.getByRole("button", {
      name: /add to cart/i,
    });
    expect(addToCartButton).toBeInTheDocument();

    fireEvent.click(addToCartButton);
    expect(mockState.addToCart).toHaveBeenCalledWith(mockProduct);
  });

  it("renders quantity controls when product is in cart", () => {
    mockState.items = [
      {
        id: 1,
        title: mockProduct.title,
        price: mockProduct.price,
        quantity: 2,
      },
    ];

    renderWithProviders(<AddToCartButton product={mockProduct} />);

    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByLabelText(/increase quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/decrease quantity/i)).toBeInTheDocument();
  });

  it("calls increaseQuantity when plus button is clicked", () => {
    mockState.items = [
      {
        id: 1,
        title: mockProduct.title,
        price: mockProduct.price,
        quantity: 2,
      },
    ];

    renderWithProviders(<AddToCartButton product={mockProduct} />);

    fireEvent.click(screen.getByLabelText(/increase quantity/i));
    expect(mockState.increaseQuantity).toHaveBeenCalledWith(mockProduct.id);
  });

  it("calls decreaseQuantity when quantity is greater than 1 and minus button is clicked", () => {
    mockState.items = [
      {
        id: 1,
        title: mockProduct.title,
        price: mockProduct.price,
        quantity: 2,
      },
    ];

    renderWithProviders(<AddToCartButton product={mockProduct} />);

    fireEvent.click(screen.getByLabelText(/decrease quantity/i));
    expect(mockState.decreaseQuantity).toHaveBeenCalledWith(mockProduct.id);
  });

  it("calls removeFromCart when quantity is 1 and decrease button is clicked", () => {
    mockState.items = [
      {
        id: 1,
        title: mockProduct.title,
        price: mockProduct.price,
        quantity: 1,
      },
    ];

    renderWithProviders(<AddToCartButton product={mockProduct} />);

    fireEvent.click(screen.getByLabelText(/decrease quantity/i));
    expect(mockState.removeFromCart).toHaveBeenCalledWith(mockProduct.id);
  });
});
