import { describe, expect, it, beforeEach } from "vitest";
import type { Product } from "@/features/products/types/product";
import { useCartStore } from "./cartStore";

const mockProduct1: Product = {
  id: 1,
  title: "Product 1",
  price: 10.99,
  description: "Description 1",
  category: "Category A",
  image: "https://example.com/1.jpg",
  rating: { rate: 4.5, count: 100 },
};

const mockProduct2: Product = {
  id: 2,
  title: "Product 2",
  price: 20.99,
  description: "Description 2",
  category: "Category B",
  image: "https://example.com/2.jpg",
  rating: { rate: 4.0, count: 50 },
};

describe("CartStore", () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  describe("addToCart", () => {
    it("adds a new product to the cart", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);

      expect(useCartStore.getState().items).toHaveLength(1);
      expect(useCartStore.getState().items[0]).toEqual({
        id: 1,
        title: "Product 1",
        price: 10.99,
        quantity: 1,
      });
    });

    it("increases quantity if product already exists in cart", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.addToCart(mockProduct1);

      expect(useCartStore.getState().items).toHaveLength(1);
      expect(useCartStore.getState().items[0].quantity).toBe(2);
    });

    it("adds multiple different products", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.addToCart(mockProduct2);

      expect(useCartStore.getState().items).toHaveLength(2);
    });
  });

  describe("removeFromCart", () => {
    it("removes a product from the cart", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.addToCart(mockProduct2);

      store.removeFromCart(1);

      expect(useCartStore.getState().items).toHaveLength(1);
      expect(useCartStore.getState().items[0].id).toBe(2);
    });

    it("does nothing if product does not exist", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);

      store.removeFromCart(999);

      expect(useCartStore.getState().items).toHaveLength(1);
    });
  });

  describe("clearCart", () => {
    it("removes all items from the cart", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.addToCart(mockProduct2);

      store.clearCart();

      expect(useCartStore.getState().items).toHaveLength(0);
    });
  });

  describe("increaseQuantity", () => {
    it("increases quantity of a product", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);

      store.increaseQuantity(1);

      expect(useCartStore.getState().items[0].quantity).toBe(2);
    });

    it("does nothing if product does not exist", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);

      store.increaseQuantity(999);

      expect(useCartStore.getState().items).toHaveLength(1);
      expect(useCartStore.getState().items[0].quantity).toBe(1);
    });
  });

  describe("decreaseQuantity", () => {
    it("decreases quantity of a product", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.increaseQuantity(1);

      store.decreaseQuantity(1);

      expect(useCartStore.getState().items[0].quantity).toBe(1);
    });

    it("removes product when quantity becomes 0", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);

      store.decreaseQuantity(1);

      expect(useCartStore.getState().items).toHaveLength(0);
    });

    it("does nothing if product does not exist", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);

      store.decreaseQuantity(999);

      expect(useCartStore.getState().items).toHaveLength(1);
    });
  });

  describe("getTotalItemsCount", () => {
    it("returns 0 for empty cart", () => {
      const store = useCartStore.getState();
      expect(store.getTotalItemsCount()).toBe(0);
    });

    it("returns the number of different products in cart", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.addToCart(mockProduct2);

      expect(store.getTotalItemsCount()).toBe(2);
    });

    it("returns count regardless of quantity", () => {
      const store = useCartStore.getState();
      store.addToCart(mockProduct1);
      store.increaseQuantity(1);
      store.increaseQuantity(1);

      // Should return 1 because it's just counting products, not total quantity
      expect(store.getTotalItemsCount()).toBe(1);
    });
  });
});
