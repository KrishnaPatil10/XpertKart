import type { Product } from "@/features/products/types/product";

export const mockProducts: Product[] = [
  {
    id: 1,
    title: "Test Product",
    price: 29.99,
    description: "This is a test product description",
    category: "Electronics",
    image: "https://example.com/product.jpg",
    rating: {
      rate: 4.5,
      count: 120,
    },
  },
];
