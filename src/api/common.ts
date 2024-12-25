export default {
    // 获取验证码
    getVerifyCode: {
        url: '/auth/phone/verify-code-with-captcha',
        method: 'post',
    },
    // 验证码登陆
    starShipLogin: {
        url: '/auth/phone/login',
        method: 'post',
    },
    // 登出
    starShipLogout: {
        url: '/auth/logout',
        method: 'post',
    },
    // 获取租户列表
    tenantList: {
        url: '/api/tenant/list-by-tenant-type',
        method: 'post',
    },
    // 获取舟易（旗舰版，专业版）用户信息
    getSingerUserInfo: {
        url: '/user/info',
        method: 'get',
    },
    // 获取舟易（集团版）用户信息
    getSingerPlusUserInfo: {
        url: '/api/user/detail',
        method: 'get',
    },
    // 刷新短token
    refreshAccessToken: {
        url: '/auth/refresh-token',
        method: 'post',
    },
    // 给管家web自动授权登陆
    saasAutoLogin: {
        url: '/auth/auto-login',
        method: 'post',
    },
    // 获取总部运营平台资源列表
    apiQueryResourceList: {
        url: '/api/resource/list',
        method: 'post',
    },
    // 通过获取saas系统时间判断营销通灰度环境
    apiQuerySaasMarketEnv: {
        url: '/saas/pro/common/get-system-time',
        method: 'get',
    },
    //子公司列表
    apiSubCompanyList: {
        url: '/api/dict/sub-company-list',
        method: 'post',
    },
    apiQueryIndicatorListByType: {
        url: '/api/indicator/page',
        method: 'post',
    },
};
