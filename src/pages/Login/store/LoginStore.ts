import UserInfoStore from '@/store/UserInfoStore';
import singerRequest from '@/utils/request';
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
            const { code, message: msg } = yield singerRequest('apiGetVerifyCode', {
                captchaVerify: params,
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
            } else if (code === 30101011) {
                // 验证码发送失败
                message.error(msg);
                callback?.(true);
            } else {
                callback?.(true);
            }
            console.log('###滑块验证返回code及message', code, msg);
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
                code: this.shortCode,
                app: 'SINGER_PLUS_WEB',
            };
            const { code, data } = yield singerRequest('apiSingerWebLogin', params);
            if (code === 0) {
                const { token } = data;
                Storage.save('authorization', token);
                Storage.save('userInfo', JSON.stringify(data));
                UserInfoStore.setUserInfo(data);
                callback?.(true);
            }
        } catch (e) {
            callback?.(false);
        } finally {
            this.loginLoading = false;
        }
    });

    loginOut = flow(function* () {
        try {
            return yield singerRequest('apiUserLoginOut');
        } catch (error) {}
    });

    getOrgList = flow(function* (callback: (result: Account[]) => void) {
        try {
            const { code, data } = yield singerRequest('apiOrgList');
            if (code === 0 && data) {
                callback?.(data);
            }
        } catch (error) {}
    });

    switchAccount = flow(function* (accountItem: Account, callback: (success: boolean) => void) {
        try {
            const { code, data } = yield singerRequest('apiSwitchLogin', accountItem);
            if (code === 0 && data) {
                const { token } = data;
                Storage.save('authorization', token);
                Storage.save('userInfo', JSON.stringify(data));
                UserInfoStore.setUserInfo(data);
                callback?.(true);
            } else {
                callback?.(false);
            }
        } catch (error) {
            callback?.(false);
        }
    });
}

export default new LoginStore();
