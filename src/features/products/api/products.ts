import { apiClient } from "@/api/apiClient";
import type { Product } from "../types/product";

export const fetchProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get("/products.json");
  return data;
};
