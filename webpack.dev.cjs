const { merge } = require('webpack-merge');
const path = require('path');
const common = require('./webpack.common.cjs');

/** @type {import('webpack').Configuration} */
module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-cheap-module-source-map',
  devServer: {
    static: {
      directory: path.join(__dirname, 'public')
    },
    historyApiFallback: true,
    port: 5173,
    hot: true,
    client: {
      overlay: true
    },
    allowedHosts: 'all'
  },
  optimization: {
    runtimeChunk: 'single'
  }
});


