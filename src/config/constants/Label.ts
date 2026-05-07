/**
 * Application-wide UI Labels and Strings
 * Grouped by feature/domain for maintainability.
 */

export const LABELS = {
  COMMON: {
    APP_NAME: "Xpert Kart",
    LOADING: "Loading...",
    ERROR_DEFAULT: "Something went wrong. Please try again.",
  },

  SHOP: {
    CART: "Cart",
    ADD_TO_CART: "Add to Cart",
    EMPTY_CART: "Your cart is empty",
    ADD_MORE_ITEMS: "Add some items to your cart!",
    CONTINUE_SHOPPING: "Continue Shopping",
    CLEAR_CART: "Clear Cart",
    PROCEED_TO_BUY: "Proceed to Buy",
    ITEM: "Item",
    PRICE: "Price",
    QUANTITY: "Quantity",
    TOTAL: "Total",
  },

  FOOTER: {
    COPYRIGHT: `© ${new Date().getFullYear()} Equal Experts. All rights reserved.`,
    PRIVACY_POLICY: "Privacy Policy",
    TERMS_OF_SERVICE: "Terms of Service",
  },
} as const;
