import { Before, After } from '@wdio/cucumber-framework'

Before(async function () {
  await browser.maximizeWindow()
})

After(async function () {
  await browser.execute(() => {
    window.sessionStorage.clear()
    window.localStorage.clear()
  })
})

