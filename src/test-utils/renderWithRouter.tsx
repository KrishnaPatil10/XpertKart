// src/test-utils/renderWithRouter.tsx
import { render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";

export function renderWithRouter(routes: any[], initialEntries = ["/"]) {
  const router = createMemoryRouter(routes, {
    initialEntries: initialEntries,
  });

  return render(<RouterProvider router={router} />);
}
