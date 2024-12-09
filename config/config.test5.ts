import { defineConfig } from 'umi';

// 管家后端请求地址
const serverUrl = 'https://test5-portal.sobeter.com/';

export default defineConfig({
    define: {
        env: 'test',
        BASE_URL: 'https://test5-singer-plus.sobeter.com',
        APP_CENTER_URL: 'https://test-app-center.sobeter.com',
        AUTH_SPHERE: 'https://test5-auth-sphere.sobeter.com',
        SAAS_URL: 'https://test5-portal.sobeter.com',
        MARKET_URL: 'https://test5-market-center.sobeter.com/market-center/',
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
            component: './SubAppHome',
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
        // {
        //     name: '总部云管家',
        //     path: '/headquarterSaas',
        //     component: './SubAppHome',
        //     wrappers: ['@/layouts/auth'],
        //     icon: 'icon-yunguanjia',
        //     key: 'headquarterSaas',
        // },
        {
            name: '总部云管家',
            path: '/headquarterSaas',
            component: './SubAppHome',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-yunguanjia',
            key: 'market-center',
            // layout: false,
        },
        // {
        //     name: '营销通',
        //     path: '/market-center/*',
        //     microApp: 'market-center',
        //     icon: 'icon-yingxiaotong',
        //     key: 'market-center',
        //     layout: false,
        // },
        {
            name: '总部舟易',
            path: '/singer-pc/*',
            microApp: 'singer-pc',
            icon: 'icon-zhouyi',
            key: 'singer-pc',
        },
        {
            name: '系统设置',
            path: '/systemSetting',
            component: './SubAppHome',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-xitongguanli',
            key: 'systemSetting',
        },
    ],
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
