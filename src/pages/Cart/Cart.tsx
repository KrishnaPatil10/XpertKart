import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useProducts } from "@/features/products/hooks/useProducts";
import { ProductDetails } from "@/features/products/components/ProductDetails/ProductDetails";
import { Loader } from "@/components/Feedback/Loader";
import { useCartStore } from "@/store/cartStore";
import { LABELS } from "@/config/constants/Label";

export const Cart = () => {
  const navigate = useNavigate();
  const { items: cartItems, clearCart } = useCartStore();
  const { data: products } = useProducts();

  const handleNavigateHome = () => {
    navigate("/");
  };

  if (!products) {
    return <Loader />;
  }

  const cartItemsWithProduct = products
    .filter((product) => cartItems.some((item) => item.id === product.id))
    .map((product) => {
      const cartItem = cartItems.find((item) => item.id === product.id);
      return {
        ...product,
        quantity: cartItem?.quantity || 0,
      };
    });

  if (cartItemsWithProduct.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">{LABELS.SHOP.EMPTY_CART}</h2>
        <p className="text-gray-600">{LABELS.SHOP.ADD_MORE_ITEMS}</p>
        <button
          type="button"
          id="continue-shopping-button"
          className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          onClick={handleNavigateHome}
        >
          {LABELS.SHOP.CONTINUE_SHOPPING}
        </button>
      </div>
    );
  }

  const totalItems = cartItemsWithProduct.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );
  const totalPrice = cartItemsWithProduct.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <>
      <div className="mb-4 md:mb-6 lg:mb-8">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm transition hover:bg-gray-50"
          onClick={handleNavigateHome}
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="sr-only">Back to Home</span>
        </button>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
        <section className="space-y-4">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Cart items</h2>
            <div className="space-y-4">
              {cartItemsWithProduct.map((product) => (
                <ProductDetails key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold mb-4">Order summary</h2>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex justify-between">
                <span>{LABELS.SHOP.ITEM}</span>
                <span>{totalItems}</span>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>{LABELS.SHOP.TOTAL}</span>
                <span
                  id="total-price"
                  className="text-lg font-semibold text-gray-900"
                >
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-2xl bg-ee-blue px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-ee-btn-hover"
            >
              {LABELS.SHOP.PROCEED_TO_BUY}
            </button>

            <button
              id="clear-cart-button"
              type="button"
              className="mt-3 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
              onClick={clearCart}
            >
              {LABELS.SHOP.CLEAR_CART}
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
