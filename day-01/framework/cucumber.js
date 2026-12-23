// Lets Cucumber (and this file) load TypeScript directly.
require('tsx/cjs');
const { config } = require('./config');

module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    requireModule: ['tsx/cjs'],
    require: ['support/**/*.ts', 'steps/**/*.ts'],
    format: ['progress', `html:${config.paths.htmlReport}`],
    retry: config.retries,
  },
};
