const { sentryWebpackPlugin } = require('@sentry/webpack-plugin');
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;

module.exports = {
    // ... other options
    devtool: 'source-map', // Source map generation must be turned on
    plugins: [
        // Put the Sentry Webpack plugin after all other plugins
        sentryWebpackPlugin({
            authToken: process.env.SENTRY_AUTH_TOKEN,
            org: 'sentry',
            project: 'singer-pc',
            url: 'https://sentry.zhoupudata.com/',
        }),
        new BundleAnalyzerPlugin(),
    ],
    resolve: {
        alias: {
            '@': require('path').resolve(__dirname, 'src'),
        },
    },
};
