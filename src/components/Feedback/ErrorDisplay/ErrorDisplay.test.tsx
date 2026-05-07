import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LABELS } from "@/config/constants/Label";
import { ErrorDisplay } from "./ErrorDisplay";

describe("ErrorDisplay", () => {
  it("renders the default error message", () => {
    render(<ErrorDisplay />);

    expect(screen.getByText(/Oops!/i)).toBeInTheDocument();
    expect(screen.getByText(LABELS.COMMON.ERROR_DEFAULT)).toBeInTheDocument();
  });

  it("renders a custom error message when provided", () => {
    const customMessage = "Unable to load products.";
    render(<ErrorDisplay message={customMessage} />);

    expect(screen.getByText(/Oops!/i)).toBeInTheDocument();
    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });
});
