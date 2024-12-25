import { defineConfig } from '@umijs/max';

export default defineConfig({
    title: '总部运营中心',
    model: {},
    initialState: {},
    request: {},
    layout: {
        title: '总部运营中心',
        locale: false, // 默认开启，如无需菜单国际化可关闭
    },
    qiankun: {
        master: {
            sandbox: {
                // experimentalStyleIsolation: true, // 实验性沙箱
            },
        },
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
            name: '',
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
            code: '100000001',
        },
        {
            name: '企业互联授权',
            path: '/enterpriseAuth',
            component: './Enterprise/DownstreamEnterprise/EnterpriseAuth',
            icon: 'icon-qiye',
            layout: false,
        },
        {
            name: '总部云管家',
            path: '/headquarterSaas',
            component: './SubAppHome',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-yunguanjia',
            key: 'headquarterSaas',
            code: '100000006',
        },
        {
            name: '营销通',
            path: '/market-center/*',
            microApp: 'market-center',
            microAppProps: {
                autoCaptureError: true,
            },
            icon: 'icon-yingxiaotong',
            key: 'market-center',
            layout: false,
            code: '100000007',
        },
        {
            name: '总部舟易',
            path: '/singer-pc/*',
            microApp: 'singer-pc',
            icon: 'icon-zhouyi',
            key: 'singer-pc',
            code: '100000021',
        },
        {
            name: '系统设置',
            path: '/systemSetting',
            component: './SubAppHome',
            wrappers: ['@/layouts/auth'],
            icon: 'icon-xitongguanli',
            key: 'systemSetting',
            code: '100000036',
        },
    ],
    fastRefresh: true,
    history: { type: 'hash' },
    hash: true,
    npmClient: 'npm',
    scripts: [`https://o.alicdn.com/captcha-frontend/aliyunCaptcha/AliyunCaptcha.js`],
    metas: [
        {
            httpEquiv: 'Cache-Control',
            content: 'no-cache, max-age=0',
        },
        {
            httpEquiv: 'Cache',
            content: 'no-cache',
        },
        {
            httpEquiv: 'Pragma',
            content: 'no-cache',
        },
        {
            httpEquiv: 'Expires',
            content: '0',
        },
        {
            name: 'renderer',
            content: 'webkit',
        },
        {
            name: 'force-rendering',
            content: 'webkit',
        },
        {
            'http-equiv': 'X-UA-Compatible',
            content: 'IE=Edge,chrome=1',
        },
    ],
});
