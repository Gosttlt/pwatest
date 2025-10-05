const { merge } = require('webpack-merge');
const common = require('./webpack.common.cjs');
const { GenerateSW } = require('workbox-webpack-plugin');

/** @type {import('webpack').Configuration} */
module.exports = merge(common, {
  mode: 'production',
  devtool: 'source-map',
  optimization: {
    splitChunks: { chunks: 'all' },
    runtimeChunk: 'single'
  },
  plugins: [
    new GenerateSW({
      clientsClaim: true,
      skipWaiting: true,
      cleanupOutdatedCaches: true,
      navigateFallback: 'index.html',
      maximumFileSizeToCacheInBytes: 6 * 1024 * 1024
    })
  ]
});


