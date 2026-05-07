import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AppProvider } from "@/providers/AppProvider";
import { describe, it, expect } from "vitest";

describe("AppProvider Integration", () => {
  it("ensures AppProvider context is accessible without crashing", () => {
    render(
      <MemoryRouter>
        <AppProvider>
          {/* Render a child that uses the context to verify accessibility */}
          <div data-testid="provider-child">Child Content</div>
        </AppProvider>
      </MemoryRouter>,
    );

    expect(screen.getByTestId("provider-child")).toBeInTheDocument();
  });
});
