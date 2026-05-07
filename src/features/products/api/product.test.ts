import { describe, it, expect, vi, beforeEach } from "vitest";
import { apiClient } from "@/api/apiClient";
import { fetchProducts } from "./products";

// 1. Mock the apiClient module
vi.mock("@/api/apiClient", () => ({
  apiClient: {
    get: vi.fn(),
  },
}));

describe("fetchProducts", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch and return products successfully", async () => {
    // 2. Setup mock data
    const mockProducts = [
      { id: 1, name: "Product A" },
      { id: 2, name: "Product B" },
    ];

    // 3. Mock the implementation of apiClient.get
    vi.mocked(apiClient.get).mockResolvedValue({ data: mockProducts });

    // 4. Call the function
    const result = await fetchProducts();

    // 5. Assertions
    expect(apiClient.get).toHaveBeenCalledWith("/products.json");
    expect(apiClient.get).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockProducts);
  });

  it("should throw an error if the API call fails", async () => {
    // Mock a rejected promise (network error)
    const mockError = new Error("Network Error");
    vi.mocked(apiClient.get).mockRejectedValue(mockError);

    // Assert that the function throws the expected error
    await expect(fetchProducts()).rejects.toThrow("Network Error");
  });
});
