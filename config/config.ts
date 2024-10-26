import { defineConfig } from '@umijs/max';

export default defineConfig({
    title: '总部运营中心',
    antd: {},
    access: {},
    model: {},
    initialState: {},
    request: {},
    layout: {
        title: '总部运营中心',
        locale: false, // 默认开启，如无需菜单国际化可关闭
    },
    define: {
        'process.env.NODE_ENV': process.env.NODE_ENV,
        'process.env.UMI_ENV': process.env.UMI_ENV,
    },
    qiankun: {
        master: {},
    },
    styledComponents: {},
    history: { type: 'hash' },
    hash: true,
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
        },
        {
            name: '企业互联',
            path: '/enterprise',
            component: './Enterprise',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-qiye',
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
            path: 'https://test4-portal.sobeter.com/saas/tologin',
            target: '_blank', // 新页面打开
            icon: 'icon-yunguanjia',
        },
        {
            name: '营销通',
            path: '/market',
            component: './Market',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-yingxiaotong',
        },
        {
            name: '舟谱易商',
            path: '/singer-pc/*',
            microApp: 'singer-pc',
            icon: 'icon-zhouyi',
        },
    ],
    npmClient: 'npm',
    scripts: [`https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js`],
    // chainWebpack: function (config) {
    //     config.merge({
    //         optimization: {
    //             splitChunks: {
    //                 chunks: 'all',
    //                 minChunks: 2,
    //                 automaticNameDelimiter: '.',
    //                 cacheGroups: {
    //                     vendor: {
    //                         name: 'vendors',
    //                         test: /[\\/]node_modules[\\/]/,
    //                         priority: 10,
    //                     },
    //                 },
    //             },
    //         },
    //     });
    // },
});
