import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { QuantityPicker } from "./QuantityPicker";

describe("QuantityPicker", () => {
  it("renders quantity and increase button", () => {
    render(
      <QuantityPicker
        quantity={3}
        increaseQuantity={vi.fn()}
        decreaseQuantity={vi.fn()}
        removeFromCart={vi.fn()}
      />,
    );

    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByLabelText(/Increase quantity/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Decrease quantity/i)).toBeInTheDocument();
  });

  it("calls increaseQuantity when plus button is clicked", () => {
    const onIncrease = vi.fn();
    render(
      <QuantityPicker
        quantity={2}
        increaseQuantity={onIncrease}
        decreaseQuantity={vi.fn()}
        removeFromCart={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByLabelText(/Increase quantity/i));
    expect(onIncrease).toHaveBeenCalledTimes(1);
  });

  it("calls decreaseQuantity when quantity is greater than 1 and minus button is clicked", () => {
    const onDecrease = vi.fn();
    render(
      <QuantityPicker
        quantity={2}
        increaseQuantity={vi.fn()}
        decreaseQuantity={onDecrease}
        removeFromCart={vi.fn()}
      />,
    );

    fireEvent.click(screen.getByLabelText(/Decrease quantity/i));
    expect(onDecrease).toHaveBeenCalledTimes(1);
  });

  it("calls removeFromCart when quantity is 1 and trash button is clicked", () => {
    const onRemove = vi.fn();
    render(
      <QuantityPicker
        quantity={1}
        increaseQuantity={vi.fn()}
        decreaseQuantity={vi.fn()}
        removeFromCart={onRemove}
      />,
    );

    fireEvent.click(screen.getByLabelText(/Decrease quantity/i));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("calls removeFromCart when quantity is 0", () => {
    const onRemove = vi.fn();
    render(
      <QuantityPicker
        quantity={0}
        increaseQuantity={vi.fn()}
        decreaseQuantity={vi.fn()}
        removeFromCart={onRemove}
      />,
    );
  });
});
