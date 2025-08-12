const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.name === 'chrome' && browser.isHeaded) {
          // Buka DevTools otomatis
          launchOptions.args.push('--auto-open-devtools-for-tabs')
        }
        return launchOptions
      })
    }
  }
})
