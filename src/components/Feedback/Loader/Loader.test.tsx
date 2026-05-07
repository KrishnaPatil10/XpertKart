import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LABELS } from "@/config/constants/Label";
import { Loader } from "./Loader";

describe("Loader", () => {
  it("renders the default loading message", () => {
    render(<Loader />);

    const loadingText = screen.getByText(LABELS.COMMON.LOADING);
    expect(loadingText).toBeInTheDocument();
  });

  it("renders a custom message when provided", () => {
    const customMessage = "Fetching items...";
    render(<Loader message={customMessage} />);

    expect(screen.getByText(customMessage)).toBeInTheDocument();
  });
});
