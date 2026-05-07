import { screen } from "@testing-library/react";
import { describe, expect, it, vi, beforeEach } from "vitest";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
// import { LABELS } from "@/config/constants/Label";
import Header from "./Header";
import * as cartStoreModule from "@/store/cartStore";
import { LABELS } from "@/config/constants/Label";

let mockCartStore = {
  items: [],
  addToCart: vi.fn(),
  removeFromCart: vi.fn(),
  clearCart: vi.fn(),
  increaseQuantity: vi.fn(),
  decreaseQuantity: vi.fn(),
  getTotalItemsCount: () => 0,
} as any;

describe("Header", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders logo image", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    const logoImage = screen.getByAltText(LABELS.COMMON.APP_NAME);
    expect(logoImage).toBeInTheDocument();
    expect(logoImage).toHaveAttribute("src", "/src/assets/logo.svg");
  });

  it("renders app name label", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    expect(screen.getByText(LABELS.COMMON.APP_NAME)).toBeInTheDocument();
  });

  it("renders cart link", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    const cartLink = screen.getByRole("link", { name: /cart/i });
    expect(cartLink).toBeInTheDocument();
    expect(cartLink).toHaveAttribute("href", "/cart");
  });

  it("renders cart link", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    const cartLink = screen.getByRole("link", { name: /cart/i });
    expect(cartLink).toBeInTheDocument();
    expect(cartLink).toHaveAttribute("href", "/cart");
  });

  it("displays cart badge when cart has items", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockImplementation((selector) => {
      const mockState = {
        items: [
          { id: 1, title: "Product 1", price: 10.99, quantity: 1 },
          { id: 2, title: "Product 2", price: 20.99, quantity: 2 },
        ],
        addToCart: vi.fn(),
        removeFromCart: vi.fn(),
        clearCart: vi.fn(),
        increaseQuantity: vi.fn(),
        decreaseQuantity: vi.fn(),
        getTotalItemsCount: () => 2,
      };
      return selector ? selector(mockState) : mockState;
    });

    renderWithProviders(<Header />);

    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("does not display cart badge when cart is empty", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    // The badge should not render when count is 0
    const badges = screen.queryAllByText(/^[0-9]+$/);
    expect(badges).toHaveLength(0);
  });

  it("renders header as sticky element", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    const header = screen.getByRole("banner");
    expect(header).toHaveClass("sticky");
    expect(header).toHaveClass("top-0");
  });

  it("logo link navigates to home", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    const homeLink = screen.getByRole("link", {
      name: new RegExp(LABELS.COMMON.APP_NAME),
    });
    expect(homeLink).toHaveAttribute("href", "/");
  });

  it("displays cart icon", () => {
    vi.spyOn(cartStoreModule, "useCartStore").mockReturnValue(mockCartStore);

    renderWithProviders(<Header />);

    const svgs = screen.getAllByRole("img", { hidden: true });
    expect(svgs.length).toBeGreaterThan(0);
  });
});
