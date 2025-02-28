import { defineConfig } from 'umi';

// 管家后端请求地址
const serverUrl = 'https://pre02-portal.joypush.com';

export default defineConfig({
    define: {
        ENV: 'pre',
        BASE_URL: 'https://pre02-singer-plus.zhoupudata.com',
        APP_CENTER_URL: 'https://pre-app-center.zhoupu123.com',
        AUTH_SPHERE: 'https://pre02-auth-sphere.zhoupudata.com',
        SAAS_URL: 'https://pre02-portal.joypush.com',
        MARKET_URL: 'https://pre02-market-center.zhoupudata.com/market-center/',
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
