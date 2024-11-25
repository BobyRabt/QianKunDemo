import UserInfoStore from '@/store/UserInfoStore';
import request, { authSphereRequest, saasRequest } from '@/utils/request';
import * as Storage from '@/utils/storage';
import { message } from 'antd';
import { flow, makeAutoObservable, runInAction } from 'mobx';

class LoginStore {
    countDownTime = 0;

    loginLoading = false;

    phone: string = '';

    shortCode: string = '';

    codeInterval: NodeJS.Timeout | undefined = undefined;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    setPhone = (_phone: string) => {
        this.phone = _phone;
    };

    setShortCode = (_shortCode: string) => {
        this.shortCode = _shortCode;
    };

    stopLoop = () => {
        if (this.codeInterval) {
            clearInterval(this.codeInterval);
        }
        this.countDownTime = 0;
    };

    getShortCode = flow(function* (this: LoginStore, params, callback: (success: boolean) => void) {
        try {
            if (this.countDownTime !== 0) {
                return;
            }
            const { code, message: msg } = yield authSphereRequest('getVerifyCode', {
                aliCaptchaVerify: params,
                clientType: 'SINGER_PLUS_WEB',
                phone: this.phone,
            });
            if (code === 0) {
                this.countDownTime = 120;
                this.codeInterval = setInterval(() => {
                    if (this.countDownTime <= 0) {
                        this.countDownTime = 0;
                        clearInterval(this.codeInterval);
                    } else {
                        runInAction(() => {
                            this.countDownTime--;
                        });
                    }
                }, 1 * 1000);
                message.success('获取成功，请注意查收验证码！');
                callback?.(true);
            } else if (code === 10011) {
                // 验证码校验失败
                callback?.(false);
            } else {
                callback?.(true);
            }
        } catch (e) {
            callback?.(false);
        }
    });

    login = flow(function* (this: LoginStore, callback: (success: boolean) => void) {
        try {
            if (this.loginLoading) {
                return;
            }
            this.loginLoading = true;
            const params = {
                phone: this.phone,
                smsCode: this.shortCode,
                clientType: 'SINGER_PLUS_WEB',
            };
            const { code, data, message: errorMessage } = yield authSphereRequest('starShipLogin', params);
            if (code === 0 && data) {
                const { accessToken, refreshToken } = data;
                Storage.save('authorization', accessToken);
                Storage.save('refreshToken', refreshToken);
                callback?.(true);
            } else {
                message.error(errorMessage ? errorMessage.replace(/"/g, '') : '登录失败，请稍后再试！');
                // callback?.(false);
            }
        } catch (e) {
            message.error('登录失败，请稍后再试！');
        } finally {
            this.loginLoading = false;
        }
    });

    getTenantList = flow(function* (this: LoginStore, callback: (tenants: Tenant[]) => void) {
        try {
            const params = {
                tenantTypes: ['SINGER_PLUS'],
            };
            const { code, data } = yield authSphereRequest('tenantList', params);
            if (code === 0 && data?.length) {
                UserInfoStore.setTenant(data[0]);
                Storage.save('tenant', JSON.stringify(data[0]));
                callback?.(data);
            } else {
                callback?.([]);
            }
        } catch (e) {
            callback?.([]);
        }
    });

    getUserInfo = flow(function* (this: LoginStore, callback: (info: UserInfo | null) => void) {
        try {
            const { code, data } = yield request('getSingerPlusUserInfo', {});
            if (code === 0) {
                Storage.save('userInfo', JSON.stringify(data));
                UserInfoStore.setUserInfo(data);
                callback?.(data);
            } else {
                callback?.(null);
            }
        } catch (e) {
            callback?.(null);
        }
    });

    loginOut = flow(function* () {
        try {
            return yield authSphereRequest('starShipLogout');
        } catch (error) {}
    });

    // 管家自动登陆
    saasAutoLogin = flow(function* () {
        try {
            const params = {
                tenantId: UserInfoStore.userInfo?.erpCode,
                tenantType: 'SAAS_50',
            };
            return yield authSphereRequest('saasAutoLogin', params, {
                erpCode: UserInfoStore.userInfo?.erpCode,
            });
        } catch (error) {}
    });

    // 请求资源列表
    queryResourceList = flow(function* () {
        try {
            const params = {
                appType: 'SINGER_PLUS_WEB',
                orgId: UserInfoStore.userInfo?.sgId,
            };
            return yield authSphereRequest('apiQueryResourceList', params);
        } catch (error) {}
    });

    // 请求营销通发布环境
    querySaasMarketEnv = flow(function* () {
        try {
            // const params = {
            //     cid: UserInfoStore.userInfo?.erpCode,
            //     tenantId: UserInfoStore.userInfo?.erpCode,
            //     tenantType: 'SAAS_50',
            // };
            return yield saasRequest(
                'apiQuerySaasMarketEnv',
                {},
                {
                    cid: UserInfoStore.userInfo?.erpCode,
                    'tenant-id': UserInfoStore.userInfo?.erpCode,
                    'tenant-type': 'SAAS_50',
                },
            );
        } catch (error) {}
    });
}

export default new LoginStore();
