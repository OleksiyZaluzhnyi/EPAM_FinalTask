class FooterComponent {
  get footer() {
    return $('footer.footer')
  }

  // Mix CSS + XPath to demonstrate both approaches
  get twitterLink() {
    return $(`//footer[contains(@class,'footer')]//li[contains(@class,'social_twitter')]/a`)
  }

  get facebookLink() {
    return $('.social_facebook a')
  }

  get linkedinLink() {
    return $(`//footer[contains(@class,'footer')]//li[contains(@class,'social_linkedin')]/a`)
  }

  async scrollIntoView() {
    await this.footer.waitForDisplayed()
    await this.footer.scrollIntoView()
  }

  async expectSocialLinksExist() {
    await expect(this.twitterLink).toBeExisting()
    await expect(this.facebookLink).toBeExisting()
    await expect(this.linkedinLink).toBeExisting()
  }

  async readSocialHrefs() {
    const twitterHref = await this.twitterLink.getAttribute('href')
    const facebookHref = await this.facebookLink.getAttribute('href')
    const linkedinHref = await this.linkedinLink.getAttribute('href')
    return { twitterHref, facebookHref, linkedinHref }
  }
}

export const footerComponent = new FooterComponent()

