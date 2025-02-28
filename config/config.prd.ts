import { defineConfig } from 'umi';

// 管家后端请求地址
const serverUrl = 'https://portal.zhoupudata.com';

export default defineConfig({
    define: {
        ENV: 'prd',
        BASE_URL: 'https://singer-plus.zhoupudata.com',
        APP_CENTER_URL: 'https://app-center.zhoupu123.com',
        AUTH_SPHERE: 'https://auth-sphere.zhoupudata.com',
        SAAS_URL: 'https://portal.zhoupudata.com',
        MARKET_URL: 'https://market-center.zhoupudata.com/market-center/',
    },
    proxy: {
        '/market-center/': {
            target: serverUrl,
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
            target: serverUrl,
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
