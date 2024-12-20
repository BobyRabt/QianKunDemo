import { authSphereRequest } from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class EmployeeListStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    queryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
        orderBy: '',
        orderType: '',
    };
    addEmployeeModalVisible: boolean = false; //创建用户弹窗
    roleList: any[] = []; //角色列表

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setParams = (payload: any) => {
        // eslint-disable-next-line guard-for-in
        for (const i in payload) {
            // @ts-ignore
            this[i] = payload[i];
        }
        this.fetchListData({});
    };

    fetchListData = flow(function* (this: EmployeeListStore, param) {
        try {
            this.listLoading = true;
            const params = Object.assign(
                {},
                this.queryParams,
                { size: this.queryParams.pageSize },
                param,
            );
            delete params.pageSize;
            const { code, data } = yield authSphereRequest('apiSystemUserList', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                // this.pageData = records;
                this.queryParams = Object.assign({}, this.queryParams, {
                    current,
                    pageSize: size,
                    total,
                });
            }
        } catch (error) {
        } finally {
            this.listLoading = false;
        }
    });

    fetchRoleListData = flow(function* (this: EmployeeListStore) {
        try {
            const { code, data } = yield authSphereRequest('apiSystemRoleAuthorityList', {});
            if (code === 0 && data) {
                this.roleList = data;
            }
        } catch (error) {
            console.error(error);
        }
    });

    saveUserData = flow(function* (this: EmployeeListStore, params) {
        try {
            return yield authSphereRequest('apiSaveUserData', params);
        } catch (error) {
            console.error(error);
        }
    });

    updateUserData = flow(function* (this: EmployeeListStore, params) {
        try {
            return yield authSphereRequest('apiUpdateUserData', params);
        } catch (error) {
            console.error(error);
        }
    });

    disableUser = flow(function* (this: EmployeeListStore, param) {
        try {
            return yield authSphereRequest('apiDisableUser', param);
        } catch (error) {}
    });

    enableUser = flow(function* (this: EmployeeListStore, param) {
        try {
            return yield authSphereRequest('apiEnableUser', param);
        } catch (error) {}
    });
}
