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
                experimentalStyleIsolation: true // 实验性沙箱
              }
        },
    },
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
