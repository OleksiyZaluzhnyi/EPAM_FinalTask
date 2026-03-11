import { BasePage } from './BasePage.js'

class InventoryPage extends BasePage {
  get title() {
    return $('.title')
  }

  get inventoryContainer() {
    return $('#inventory_container')
  }

  get cartBadge() {
    return $('.shopping_cart_badge')
  }

  productCardByName(name) {
    // XPath: find a card that contains the title text
    return $(
      `//div[contains(@class,'inventory_item') and .//div[contains(@class,'inventory_item_name') and normalize-space()="${name}"]]`
    )
  }

  async captureProductData(name) {
    const card = this.productCardByName(name)
    await card.waitForDisplayed()

    // CSS within card for maintainability/performance
    const priceEl = await card.$('.inventory_item_price')
    const descEl = await card.$('.inventory_item_desc')

    const price = (await priceEl.getText()).trim()
    const description = (await descEl.getText()).trim()

    return { name, price, description }
  }

  async openProductDetails(name) {
    const card = this.productCardByName(name)
    await card.waitForDisplayed()
    await card.$('.inventory_item_name').click()
  }

  async waitForLoaded() {
    await this.inventoryContainer.waitForDisplayed()
    await this.title.waitForDisplayed()
    await expect(this.title).toHaveText('Products')
  }

  async expectCartBadgeCount(expectedCount) {
    if (expectedCount === 0) {
      await expect(this.cartBadge).not.toBeDisplayed()
      return
    }
    await expect(this.cartBadge).toBeDisplayed()
    await expect(this.cartBadge).toHaveText(String(expectedCount))
  }
}

export const inventoryPage = new InventoryPage()

