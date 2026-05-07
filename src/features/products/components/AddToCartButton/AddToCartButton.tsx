import { useCartStore } from "@/store/cartStore";
import type { Product } from "../../types/product";
import { QuantityPicker } from "@/components/QuantityPicker";
import { LABELS } from "@/config/constants/Label";

interface Props {
  product: Product;
}

export const AddToCartButton = ({ product }: Props) => {
  // Select only the specific item and actions to prevent unnecessary re-renders
  const item = useCartStore((state) =>
    state.items.find((i) => i.id === product.id),
  );

  const addToCart = useCartStore((state) => state.addToCart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const quantity = item?.quantity || 0;

  // State 1: Not in Cart
  if (quantity === 0) {
    return (
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-ee-blue hover:bg-ee-btn-hover text-ee-text-white font-lexend py-2 px-4 rounded-full shadow-sm transition-colors border border-ee-blue font-medium text-sm"
      >
        {LABELS.SHOP.ADD_TO_CART}
      </button>
    );
  }

  // State 2: In Cart (Quantity Controls)
  return (
    <QuantityPicker
      quantity={quantity}
      increaseQuantity={() => increaseQuantity(product.id)}
      decreaseQuantity={() => decreaseQuantity(product.id)}
      removeFromCart={() => removeFromCart(product.id)}
    />
  );
};
