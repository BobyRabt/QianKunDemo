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

    fetchListData = flow(function* (this: RoleAuthorityStore) {
        try {
            const { code, data } = yield authSphereRequest('apiSystemRoleAuthorityList');
            if (code === 0 && data) {
                this.pageData = data;
            }
        } catch (error) {
            console.error('Error fetching list data:', error);
        } finally {
            this.listLoading = false;
        }
    });

    deleteRoleById = flow(function* (this: RoleAuthorityStore, param) {
        try {
            return yield authSphereRequest('apiDeleteRoleById', param);
        } catch (error) {
            console.error(error);
        }
    });
}
