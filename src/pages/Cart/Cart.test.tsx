import { screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import type { Product } from "@/features/products/types/product";
import { Cart } from "./Cart";
import * as useProductsModule from "@/features/products/hooks/useProducts";
import * as cartStoreModule from "@/store/cartStore";
import { LABELS } from "@/config/constants/Label";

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

const mockNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe("Cart", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("displays loading state when products are loading", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: undefined,
      isLoading: true,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    expect(screen.getByText(/Loading/i)).toBeInTheDocument();
  });

  it("displays empty cart message when cart is empty", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);
    let emptyCartLabel = LABELS.SHOP.EMPTY_CART;
    let addMoreItemsLabel = LABELS.SHOP.ADD_MORE_ITEMS;
    expect(screen.getByText(emptyCartLabel)).toBeInTheDocument();
    expect(screen.getByText(addMoreItemsLabel)).toBeInTheDocument();
  });

  it("displays continue shopping button in empty cart", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    expect(
      screen.getByRole("button", { name: /Continue shopping/i }),
    ).toBeInTheDocument();
  });

  it("displays cart items when cart has products", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [
        { id: 1, title: "Product 1", price: 10.99, quantity: 2 },
        { id: 2, title: "Product 2", price: 20.99, quantity: 1 },
      ],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    expect(screen.getByText("Cart items")).toBeInTheDocument();
    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
  });

  it("displays order summary with correct total price and items", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [
        { id: 1, title: "Product 1", price: 10.99, quantity: 2 },
        { id: 2, title: "Product 2", price: 20.99, quantity: 1 },
      ],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    expect(screen.getByText("Order summary")).toBeInTheDocument();
    // Total items: 2 + 1 = 3
    expect(screen.getByText("3")).toBeInTheDocument();
    // Total price: (10.99 * 2) + (20.99 * 1) = 42.97
    expect(screen.getByText("$42.97")).toBeInTheDocument();
  });

  it("displays back to home button", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [{ id: 1, title: "Product 1", price: 10.99, quantity: 1 }],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    const backButton = screen.getByRole("button", { name: /Back to Home/i });
    expect(backButton).toBeInTheDocument();
  });

  it("calls clearCart when clear cart button is clicked", () => {
    const clearCartMock = vi.fn();
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [{ id: 1, title: "Product 1", price: 10.99, quantity: 1 }],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: clearCartMock,
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    const clearButton = screen.getByRole("button", { name: /Clear Cart/i });
    fireEvent.click(clearButton);

    expect(clearCartMock).toHaveBeenCalled();
  });

  it("displays proceed to buy button in filled cart", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      isLoading: false,
      isError: false,
    } as any);

    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue({
      items: [{ id: 1, title: "Product 1", price: 10.99, quantity: 1 }],
      addToCart: vi.fn(),
      removeFromCart: vi.fn(),
      clearCart: vi.fn(),
      increaseQuantity: vi.fn(),
      decreaseQuantity: vi.fn(),
      getTotalItemsCount: vi.fn(),
    } as any);

    renderWithProviders(<Cart />);

    expect(
      screen.getByRole("button", { name: /Proceed to Buy/i }),
    ).toBeInTheDocument();
  });

  it("should navigate to the home page when handleNavigateHome is triggered", () => {
    renderWithProviders(<Cart />);
    const navButton = screen.getByRole("button", { name: /Back to Home/i });
    fireEvent.click(navButton);
    expect(mockNavigate).toHaveBeenCalledWith("/");
    expect(mockNavigate).toHaveBeenCalledTimes(1);
  });
});
