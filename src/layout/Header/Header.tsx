import { ShoppingCart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useCartStore } from "@/store/cartStore";
import { LABELS } from "@/config/constants/Label";

const Header = () => {
  const cartItemCount = useCartStore((state) => state.items.length);
  return (
    <header className="border-b bg-ee-charcoal sticky top-0 z-50">
      <div className="w-full">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-lg font-semibold text-white">
              <div className="flex items-center gap-2">
                <img
                  id="logo"
                  src="/src/assets/logo.svg"
                  alt={LABELS.COMMON.APP_NAME}
                  className="h-6 w-auto"
                />
                <label
                  htmlFor="logo"
                  className="text-lg font-semibold text-white"
                >
                  {LABELS.COMMON.APP_NAME}
                </label>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="flex items-center gap-6 text-sm">
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-md border border-transparent text-white transition-all ${
                    isActive
                      ? "border-white/40 bg-white/10 font-semibold"
                      : "hover:border-white/40 hover:bg-white/10"
                  }`
                }
              >
                <div className="relative">
                  <ShoppingCart
                    id="cart-icon"
                    className="h-5 w-5"
                    strokeWidth={2}
                  />

                  {/* 2. The Badge (Only show if count > 0) */}
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <span className="hidden md:inline">{LABELS.SHOP.CART}</span>
              </NavLink>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
