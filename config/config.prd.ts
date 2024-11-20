import { defineConfig } from 'umi';

export default defineConfig({
    define: {
        env: 'prd',
        BASE_URL: 'https://singer-plus.zhoupudata.com',
        APP_CENTER_URL: 'https://app-center.zhoupu123.com',
        AUTH_SPHERE: 'https://auth-sphere.zhoupudata.com',
        SINGER_URL: 'https://singer-plus.zhoupudata.com/singer-pc/',
        MARKET_URL: 'https://portal.zhoupudata.com/saas/market-center/',
    },
    routes: [
        {
            path: '/',
            redirect: '/home',
        },
        {
            name: '登录',
            path: '/login',
            component: './Login',
            layout: false,
        },
        {
            name: '首页',
            path: '/home',
            component: './Home',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-shouye',
            key: 'home',
        },
        {
            name: '企业互联',
            path: '/enterprise',
            component: './Enterprise',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-qiye',
            key: 'enterprise',
        },
        {
            name: '企业互联授权',
            path: '/enterpriseAuth',
            component: './Enterprise/DownstreamEnterprise/EnterpriseAuth',
            icon: 'icon-qiye',
            layout: false,
        },
        {
            name: '云管家',
            path: 'https://portal.zhoupudata.com/saas/auto-login',
            target: '_blank', // 新页面打开
            icon: 'icon-yunguanjia',
            key: 'saas',
        },
        {
            name: '营销通',
            path: '/market-center/*',
            microApp: 'saas-market',
            icon: 'icon-yingxiaotong',
            key: 'marketCenter',
        },
        {
            name: '舟谱易商',
            path: '/singer-pc/*',
            microApp: 'singer-pc',
            icon: 'icon-zhouyi',
            key: 'singer-pc/home',
        },
    ],
});
