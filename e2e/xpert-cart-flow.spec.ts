import { test, expect, Page } from "@playwright/test";

test.describe("Xpert Kart E2E Test Suite", () => {
  test.describe.configure({ mode: "serial" });

  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
  });

  test("Step 1: Open app", async () => {
    await page.goto("/");
  });

  test("should show app title and cart icon", async () => {
    await expect(page).toHaveTitle(/Xpert Kart/);
    const cartIcon = page.locator("#cart-icon");
    await expect(cartIcon).toBeVisible();
  });

  test("should be have Add to cart button", async () => {
    const addToCartButton = page
      .getByRole("button", { name: /Add to Cart/i })
      .first();
    await expect(addToCartButton).toBeVisible();
  });

  test("should show trash icon when quantity is 1", async () => {
    await addFirstItemToCart(page);
    const trashIcon = page.locator("#remove-decrease-button");

    await expect(trashIcon).toBeVisible();
  });

  test("should increase and decrease item quantity", async () => {
    let quantityValue = await updateQuantity(page, "increment");
    await expect(quantityValue).toContainText("2");
    quantityValue = await updateQuantity(page, "decrement");
    await expect(quantityValue).toContainText("1");
  });

  test("should navigate to cart page after clicking cart icon", async () => {
    await page.locator("#cart-icon").click();
    await expect(page).toHaveURL(/\/cart/);
  });

  test("should check total price on cart page", async () => {
    const totalPrice = page.locator("#total-price");
    await expect(totalPrice).toContainText("$109.95");
  });

  test("should increase quantity and check total price on cart page", async () => {
    let quantityValue = await updateQuantity(page, "increment");
    await expect(quantityValue).toContainText("2");
    const totalPrice = page.locator("#total-price");
    await expect(totalPrice).toContainText("$219.90");
  });

  test("should click on clear cart button and empty the cart", async () => {
    const clearCartButton = page.locator("#clear-cart-button");
    await clearCartButton.click();
    const continueShoppingButton = page.locator("#continue-shopping-button");
    await expect(continueShoppingButton).toBeVisible();
  });

  test("should click on continue shopping button and navigate to home", async () => {
    const continueShoppingButton = page.locator("#continue-shopping-button");
    await continueShoppingButton.click();
    await expect(page).toHaveURL(/\/$/);
  });
});

const addFirstItemToCart = async (page: Page) => {
  const addToCartButton = page
    .getByRole("button", { name: /Add to Cart/i })
    .first();
  await addToCartButton.click();
};

const updateQuantity = async (
  page: Page,
  action: "increment" | "decrement",
) => {
  const quantityValue = page.locator("#product-quantity");
  const plusButton = page.locator("#increase-button");
  const minusButton = page.locator("#remove-decrease-button");
  if (action === "increment") {
    await plusButton.click();
  } else {
    await minusButton.click();
  }
  return quantityValue;
};
