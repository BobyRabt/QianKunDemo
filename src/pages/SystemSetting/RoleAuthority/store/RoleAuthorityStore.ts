import UserInfoStore from '@/store/UserInfoStore';
import { authSphereRequest } from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class RoleAuthorityStore {
    listLoading: boolean = false;
    pageData: any[] = [];

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setParams = (payload: any) => {
        for (const i in payload) {
            this[i] = payload[i];
        }
    };

    fetchListData = flow(function* (this: RoleAuthorityStore, param) {
        try {
            const tenant = UserInfoStore.tenant;
            if (tenant) {
                const { id, tenantType } = tenant;
                const { code, data } = yield authSphereRequest('apiSystemRoleAuthorityList', {
                    tenantId: id,
                    tenantType: tenantType,
                });
                if (code === 0 && data) {
                    this.pageData = data;
                }
            } else {
                console.error('Tenant information is not available');
            }
        } catch (error) {
            console.error('Error fetching list data:', error);
        } finally {
            this.listLoading = false;
        }
    });
}
