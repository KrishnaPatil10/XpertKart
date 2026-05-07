import { createQueryClient } from "@/api/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

export const AppProvider = ({ children }: { children: ReactNode }) => {
  // Use useState to ensure the client is created once per application lifecycle
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
