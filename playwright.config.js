const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:8899',
  },
  webServer: {
    command: 'python -m http.server 8899 --bind 127.0.0.1 --directory _build',
    url: 'http://127.0.0.1:8899/',
    reuseExistingServer: false,
    timeout: 120000,
  },
});

