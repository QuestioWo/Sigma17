// react-scripts 5 configures webpack-dev-server 4, but only webpack-dev-server 5 has the security fixes.
// This translates the options (and the method) that version 5 removed, then runs the normal start script.
const WebpackDevServer = require('webpack-dev-server');

const configPath = require.resolve('react-scripts/config/webpackDevServer.config');
const createConfig = require(configPath);

require.cache[configPath].exports = (...args) => {
  const { https, onBeforeSetupMiddleware, onAfterSetupMiddleware, ...config } = createConfig(...args);

  return {
    ...config,
    server : https ? { type : 'https', options : https === true ? {} : https } : 'http',
    setupMiddlewares : (middlewares, devServer) => {
      onBeforeSetupMiddleware(devServer);
      onAfterSetupMiddleware(devServer);

      return middlewares;
    }
  };
};

WebpackDevServer.prototype.close = WebpackDevServer.prototype.stop;

require('react-scripts/scripts/start');
