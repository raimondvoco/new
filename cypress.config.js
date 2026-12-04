const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://arvutitark.ee',
    viewportWidth: 1440,
    viewportHeight: 900,
    defaultCommandTimeout: 15000,
    pageLoadTimeout: 90000,
    video: true,
    screenshotOnRunFailure: true,
    // Päris veebileht võib vahel aeglane olla: käsurealt joostes proovitakse uuesti
    retries: { runMode: 2, openMode: 0 },
    // Statistikat ja reklaami ei laadita, et testid ei moonutaks poe analüütikat
    blockHosts: [
      '*.google-analytics.com',
      'analytics.google.com',
      '*.googletagmanager.com',
      '*.doubleclick.net',
      'www.google.com',
      '*.facebook.net',
      '*.zendesk.com',
      '*.zdassets.com',
    ],
  },
})
