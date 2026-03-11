function edgeCaps() {
  return {
    browserName: 'MicrosoftEdge',
    maxInstances: 1,
    'ms:edgeOptions': { args: ['--disable-gpu'] }
  }
}

function firefoxCaps() {
  return {
    browserName: 'firefox',
    maxInstances: 1,
    'moz:firefoxOptions': { args: ['-private'] }
  }
}

const browserEnv = (process.env.BROWSER || '').toLowerCase()
const capabilities =
  browserEnv === 'firefox'
    ? [firefoxCaps()]
    : browserEnv === 'edge'
      ? [edgeCaps()]
      : [edgeCaps(), firefoxCaps()]

export const config = {
  runner: 'local',
  baseUrl: 'https://www.saucedemo.com',
  specs: ['./features/**/*.feature'],
  maxInstances: 2,

  capabilities,

  waitforTimeout: 15000,

  framework: 'cucumber',
  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        addConsoleLogs: true
      }
    ]
  ],

  cucumberOpts: {
    require: ['./features/step-definitions/**/*.js', './features/support/**/*.js'],
    tagExpression: '',
    timeout: 60000,
    ignoreUndefinedDefinitions: false
  },

  before: async function () {
    const { expect: wdioExpect } = await import('expect-webdriverio')
    global.expect = wdioExpect
  },

  beforeScenario: async function () {
    await browser.setTimeout({ implicit: 0, pageLoad: 60000, script: 60000 })
  },

  afterStep: async function (_test, _context, { passed }) {
    if (!passed) {
      await browser.takeScreenshot()
    }
  }
}

