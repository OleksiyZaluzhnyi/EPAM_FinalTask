export class BasePage {
  async open(path = '/') {
    await browser.url(path)
  }

  async waitForUrlContains(partial) {
    await browser.waitUntil(
      async () => (await browser.getUrl()).includes(partial),
      {
        timeout: 15000,
        timeoutMsg: `Expected URL to include "${partial}"`
      }
    )
  }
}

