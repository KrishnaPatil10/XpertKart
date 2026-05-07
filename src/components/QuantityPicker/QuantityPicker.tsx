import { Minus, Plus, Trash2 } from "lucide-react";

interface Props {
  quantity: number;
  increaseQuantity: () => void;
  removeFromCart: () => void;
  decreaseQuantity: () => void;
}

export const QuantityPicker = ({
  quantity,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
}: Props) => {
  const removeOrDecreaseIcon =
    quantity === 1 ? (
      <Trash2 size={16} className="text-red-500" />
    ) : (
      <Minus size={16} />
    );
  return (
    <div className="flex items-center justify-between w-full bg-gray-100 rounded-full p-1 border border-gray-200">
      <button
        id="remove-decrease-button"
        onClick={quantity === 1 ? removeFromCart : decreaseQuantity}
        className="p-1.5 hover:bg-white rounded-full transition-colors text-ee-charcoal"
        aria-label="Decrease quantity"
      >
        {removeOrDecreaseIcon}
      </button>
      <span id="product-quantity">{quantity}</span>
      <button
        id="increase-button"
        onClick={increaseQuantity}
        className="p-1.5 hover:bg-white rounded-full transition-colors text-ee-charcoal"
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};
