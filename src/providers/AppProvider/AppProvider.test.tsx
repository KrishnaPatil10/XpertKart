import { render, screen } from "@testing-library/react";
import { useQueryClient } from "@tanstack/react-query";
import { describe, expect, it } from "vitest";
import { AppProvider } from "./AppProvider";

// Test component that uses the QueryClient
const TestComponent = () => {
  const queryClient = useQueryClient();
  return (
    <div data-testid="query-client-present">
      {queryClient ? "present" : "absent"}
    </div>
  );
};

describe("AppProvider", () => {
  it("renders children", () => {
    render(
      <AppProvider>
        <div data-testid="test-child">Test Child</div>
      </AppProvider>,
    );

    expect(screen.getByTestId("test-child")).toBeInTheDocument();
  });

  it("provides QueryClient to children", () => {
    render(
      <AppProvider>
        <TestComponent />
      </AppProvider>,
    );

    expect(screen.getByTestId("query-client-present")).toHaveTextContent(
      "present",
    );
  });

  it("creates QueryClient with correct default options", () => {
    const TestQueryOptions = () => {
      const queryClient = useQueryClient();
      const defaultOptions = queryClient.getDefaultOptions();

      return (
        <div>
          <div data-testid="retry">
            {defaultOptions.queries?.retry?.toString()}
          </div>
          <div data-testid="stale-time">
            {defaultOptions.queries?.staleTime?.toString()}
          </div>
        </div>
      );
    };

    render(
      <AppProvider>
        <TestQueryOptions />
      </AppProvider>,
    );

    expect(screen.getByTestId("retry")).toHaveTextContent("false");
    expect(screen.getByTestId("stale-time")).toHaveTextContent("Infinity");
  });
});
