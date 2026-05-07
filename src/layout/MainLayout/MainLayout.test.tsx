import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/test-utils/renderWithProviders";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./MainLayout";

describe("MainLayout", () => {
  it("renders header, outlet content, and footer", () => {
    renderWithProviders(
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={<div data-testid="outlet-child">Outlet content</div>}
          />
        </Route>
      </Routes>,
    );

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByTestId("outlet-child")).toHaveTextContent(
      "Outlet content",
    );
    expect(
      screen.getByText(/Equal Experts\. All rights reserved\./i),
    ).toBeInTheDocument();
  });
});
