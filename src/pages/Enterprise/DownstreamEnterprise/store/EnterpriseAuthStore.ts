import request, { authSphereRequest } from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class EnterpriseAuthStore {

    account: string = '';

    pwd: string = '';

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setAccount = (_account: string) => {
        this.account = _account;
    }

    @action
    setPwd = (_pwd: string) => {
        this.pwd = _pwd;
    }

    login = flow(function* (this: EnterpriseAuthStore, params: any, callback: (success: boolean) => void) {
        try {
            const { code, data } = yield authSphereRequest('apiPasswordLogin', {});
        } catch (e) {}
    })

    getTenantList = flow(function* (this: EnterpriseAuthStore) {
        try {
            const { code, data } = yield authSphereRequest('tenantList', {});
        } catch (e) {}
    })

    authBind = flow(function* (this: EnterpriseAuthStore) {
        try {
            const { code, data } = yield authSphereRequest('apiAuthBind', {});
        } catch (e) {}
    })
}