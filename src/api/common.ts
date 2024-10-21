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
        url: '/auth/phone/logout',
        method: 'post',
    },
    // 获取租户列表
    tenantList: {
        url: '/api/tenant/list-by-systems',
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
};
