import { BasePage } from './BasePage.js'

class ProductDetailsPage extends BasePage {
  get name() {
    return $('.inventory_details_name')
  }

  get description() {
    return $('.inventory_details_desc')
  }

  get price() {
    return $('.inventory_details_price')
  }

  get addToCartButton() {
    return $('button.btn_inventory')
  }

  async waitForLoaded() {
    await this.name.waitForDisplayed()
    await this.price.waitForDisplayed()
    await this.description.waitForDisplayed()
    await this.waitForUrlContains('inventory-item.html')
  }

  async readProductData() {
    await this.waitForLoaded()
    return {
      name: (await this.name.getText()).trim(),
      price: (await this.price.getText()).trim(),
      description: (await this.description.getText()).trim()
    }
  }

  async addToCart() {
    await this.addToCartButton.waitForClickable()
    await this.addToCartButton.click()
  }
}

export const productDetailsPage = new ProductDetailsPage()

