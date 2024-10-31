import request, { authSphereRequest } from '@/utils/request';
import { message } from 'antd';
import { action, flow, makeAutoObservable } from 'mobx';

export default class EnterpriseAuthStore {

    hashParams: any = {};

    account: string = '';

    pwd: string = '';

    accessToken: string = '';

    refreshToken: string = '';

    tenants: Tenant[] = [];

    currentTenant: Tenant | null = null;

    authBindSuccess: boolean = false;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        this.authBindSuccess = false;
    }

    @action
    setHashParams = (_params: any) => {
        this.hashParams = _params;
    }

    @action
    setAccount = (_account: string) => {
        this.account = _account;
    }

    @action
    setPwd = (_pwd: string) => {
        this.pwd = _pwd;
    }

    @action
    setCurrentTenant = (_tenant: Tenant) => {
        this.currentTenant = _tenant;
    }

    login = flow(function* (this: EnterpriseAuthStore, captchaVerifyParam: any, callback: (success: boolean) => void) {
        try {
            const params = {
                aliCaptchaVerify: captchaVerifyParam,
                clientType: 'SINGER_PLUS_BIND_H5',
                phone: this.account,
                password: this.pwd,
            };
            const { code, data } = yield authSphereRequest('apiPasswordLogin', params);
            if (code === 0 && data) {
                const { accessToken, refreshToken } = data;
                this.accessToken = accessToken;
                this.refreshToken = refreshToken;
                callback?.(true);
            } else {
                callback?.(false);
            }
        } catch (e) {}
    });

    getTenantList = flow(function* (this: EnterpriseAuthStore, callback: (tenants: Tenant[]) => void) {
        try {
            const params = {
                tenantTypes: ['SAAS_50'],
            };
            const { code, data } = yield authSphereRequest('tenantList', params, {
                authorization: this.accessToken,
            });
            if (code === 0 && data?.length) {
                this.tenants = data;
                callback?.(data);
            } else {
                callback?.([]);
            }
        } catch (e) {
            callback?.([]);
        }
    });

    authBind = flow(function* (this: EnterpriseAuthStore, callback: (success: boolean) => void) {
        try {
            if (!this.currentTenant) {
                message.error('请先选择账号!');
                return;
            }
            const params = {
                cid: this.currentTenant?.id,
                ...this.hashParams,
            };
            const { code, message: errorMessage } = yield request('apiAuthBind', params, {
                authorization: this.accessToken,
                'tenant-id': this.currentTenant?.id,
                'tenant-type': this.currentTenant?.tenantType,
            });
            if (code === 0) {
                this.authBindSuccess = true;
                callback?.(true);
            } else {
                this.authBindSuccess = false;
                message.error(errorMessage);
                callback?.(false);
            }
        } catch (e) {
            callback?.(false);
        }
    });
}