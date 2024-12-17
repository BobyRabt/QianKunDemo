import { authSphereRequest } from '@/utils/request';
import { flow, makeAutoObservable } from 'mobx';

export default class RoleDetailStore {
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    fetchTemplateData = flow(function* (this: RoleDetailStore, param) {
        try {
            // const { id, tenantType } = UserInfoStore.tenant;
            const { code, data } = yield authSphereRequest('apiSystemRoleTemplate', {
                tenantId: id,
                tenantType: tenantType,
            });
            if (code === 0 && data) {
                // this.pageData = data;
            }
        } catch (error) {}
    });
}
