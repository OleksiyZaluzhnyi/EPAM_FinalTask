import { Given, When, Then } from '@wdio/cucumber-framework'

import { loginPage } from '../../src/pages/LoginPage.js'
import { inventoryPage } from '../../src/pages/InventoryPage.js'
import { productDetailsPage } from '../../src/pages/ProductDetailsPage.js'
import { footerComponent } from '../../src/pages/FooterComponent.js'
import { logger } from '../../src/utils/logger.js'

let inventoryData

async function expectNewTabUrl(linkEl, expectedUrlParts) {
  const handlesBefore = await browser.getWindowHandles()

  await linkEl.scrollIntoView()
  await linkEl.click()

  await browser.waitUntil(
    async () => (await browser.getWindowHandles()).length > handlesBefore.length,
    { timeout: 15000, timeoutMsg: 'Expected a new tab/window to open' }
  )

  const handlesAfter = await browser.getWindowHandles()
  const newHandle = handlesAfter.find((h) => !handlesBefore.includes(h))
  await browser.switchToWindow(newHandle)

  const expectedParts = Array.isArray(expectedUrlParts) ? expectedUrlParts : [expectedUrlParts]
  await browser.waitUntil(
    async () => {
      const url = (await browser.getUrl()).toLowerCase()
      return expectedParts.some((p) => url.includes(String(p).toLowerCase()))
    },
    {
      timeout: 15000,
      timeoutMsg: `Expected URL to include one of: ${expectedParts.join(', ')}`
    }
  )

  await browser.closeWindow()
  await browser.switchToWindow(handlesBefore[0])
}

Given('I open the SauceDemo login page', async () => {
  await loginPage.open()
})

Given('I login as {string} with password {string}', async (username, password) => {
  await loginPage.login(username, password)
})

Then('I should be on the inventory page', async () => {
  await inventoryPage.waitForLoaded()
})

When('I capture the inventory data for {string}', async (productName) => {
  inventoryData = await inventoryPage.captureProductData(productName)
  logger.info(`Verifying product: ${inventoryData.name}`)
})

When('I open the details page for {string}', async (productName) => {
  await inventoryPage.openProductDetails(productName)
  await productDetailsPage.waitForLoaded()
})

Then('the product details should match the inventory data', async () => {
  if (!inventoryData) throw new Error('Inventory data was not captured')
  const detailsData = await productDetailsPage.readProductData()

  await expect(detailsData.name).toEqual(inventoryData.name)
  await expect(detailsData.price).toEqual(inventoryData.price)
  await expect(detailsData.description).toEqual(inventoryData.description)
})

Then('I add the product to the cart from the details page', async () => {
  await productDetailsPage.addToCart()
})

Then('the cart badge should show {int} item', async (count) => {
  await inventoryPage.expectCartBadgeCount(count)
})

When('I scroll to the footer', async () => {
  await footerComponent.scrollIntoView()
})

Then('the social links should exist', async () => {
  await footerComponent.expectSocialLinksExist()

  const hrefs = await footerComponent.readSocialHrefs()
  await expect(hrefs.twitterHref).toContain('twitter.com')
  await expect(hrefs.facebookHref).toContain('facebook.com')
  await expect(hrefs.linkedinHref).toContain('linkedin.com')
})

Then('the social links should open correct urls in a new tab', async () => {
  await expectNewTabUrl(footerComponent.twitterLink, ['twitter.com', 'x.com'])
  await expectNewTabUrl(footerComponent.facebookLink, 'facebook.com/saucelabs')
  await expectNewTabUrl(footerComponent.linkedinLink, 'linkedin.com')
})

