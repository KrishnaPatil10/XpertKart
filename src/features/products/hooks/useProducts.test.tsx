import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useProducts } from "./useProducts"; // Adjust path
import { fetchProducts } from "../api/products"; // Adjust path
import { mockProducts } from "@/test-utils/mockProducts";

// 1. Mock the API call
vi.mock("../api/products", () => ({
  fetchProducts: vi.fn(),
}));

// 2. Create a wrapper component for the QueryClientProvider
const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // Disable retries to speed up tests
      },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

const mockData = mockProducts;

describe("useProducts hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return loading state initially and then success with data", async () => {
    vi.mocked(fetchProducts).mockResolvedValue(mockData);

    const { result } = renderHook(() => useProducts(), {
      wrapper: createWrapper(),
    });

    // Verify initial loading state
    expect(result.current.isLoading).toBe(true);

    // Wait for the query to resolve
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    // Verify data matches mock
    expect(result.current.data).toEqual(mockData);
    expect(fetchProducts).toHaveBeenCalledTimes(1);
  });

  it("should return error state when fetch fails", async () => {
    const error = new Error("Failed to fetch");
    vi.mocked(fetchProducts).mockRejectedValue(error);

    const { result } = renderHook(() => useProducts(), {
      wrapper: createWrapper(),
    });

    // Wait for the query to fail
    await waitFor(() => expect(result.current.isError).toBe(true));

    // Verify error is captured
    expect(result.current.error).toEqual(error);
  });
});
