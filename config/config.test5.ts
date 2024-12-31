import { defineConfig } from 'umi';

// 管家后端请求地址
const serverUrl = 'https://test5-portal.sobeter.com/';

export default defineConfig({
    devtool: 'source-map',
    define: {
        env: 'test',
        BASE_URL: 'https://test5-singer-plus.sobeter.com',
        APP_CENTER_URL: 'https://test-app-center.sobeter.com',
        AUTH_SPHERE: 'https://test5-auth-sphere.sobeter.com',
        SAAS_URL: 'https://test5-portal.sobeter.com',
        MARKET_URL: 'https://test5-market-center.sobeter.com/market-center/',
    },
    proxy: {
        '/market-center/': {
            target: 'http://10.10.42.71:8000',
            changeOrigin: true,
            secure: false,
            pathRewrite: { '^/market-center/': '/market-center/' },
        },
        '/saas': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/saas/erpweb/': {
            target: 'http://10.10.42.71:8000',
            changeOrigin: true,
            secure: false,
            pathRewrite: { '^/saas/erpweb/': '' },
        },
        '/quantum': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/messiah': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/toliman': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/deepspace': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/redcoast': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/mantis': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
        '/trisolaris': {
            target: serverUrl,
            changeOrigin: true,
            secure: false,
        },
    },
});
