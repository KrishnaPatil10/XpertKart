import { QueryClient } from "@tanstack/react-query";

export const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false, // Prevents Vitest from hanging during failures
        staleTime: Infinity,
      },
    },
  });
