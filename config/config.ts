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
    qiankun: {
        master: {},
    },
    history: { type: 'hash' },
    hash: true,
    routes: [
        {
            path: '/',
            redirect: '/home',
        },
        {
            name: '首页',
            path: '/home',
            component: './Home',
            wrappers: ['@/layouts/auth'],
        },
        {
            name: '登录',
            path: '/login',
            component: './Login',
        },
        {
            name: '企业互联',
            path: '',
            microApp: '',
        },
        {
            name: '云管家',
            path: '/app3/*',
            microApp: 'app3',
        },
        {
            name: '营销通',
            path: '',
            microApp: '',
        },
        {
            name: '舟谱易商',
            path: '/singer-pc/*',
            microApp: 'singer-pc',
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
