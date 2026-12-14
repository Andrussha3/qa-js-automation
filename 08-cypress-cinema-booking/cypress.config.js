const { defineConfig } = require('cypress');

module.exports = defineConfig({
  allowCypressEnv: false,
  projectId: 'hns2h5',

  e2e: {
    // baseUrl: "http://qamid.tmweb.ru",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
