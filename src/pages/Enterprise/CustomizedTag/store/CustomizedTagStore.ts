import { authSphereRequest } from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class CustomizedTagStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    queryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
    };
    addTagModalVisible: boolean = false; //编辑标签弹窗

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

    fetchListData = flow(function* (this: CustomizedTagStore, param) {
        try {
            this.listLoading = true;
            const params = Object.assign(
                {},
                this.queryParams,
                { size: this.queryParams.pageSize },
                param,
            );
            delete params.pageSize;
            const { code, data } = yield authSphereRequest('', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.pageData = records;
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
}
