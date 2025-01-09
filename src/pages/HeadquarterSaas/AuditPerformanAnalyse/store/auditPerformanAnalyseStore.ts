import singerRequest from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class auditPerformanAnalyseStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    queryParams = {
        id: '',
        cid: '',
        current: 1,
        pageSize: 10,
        total: 0,
    };
    //刷新轮询接口id
    taskId = '';
    //轮询flag
    pollFlag = false; //默认不开启

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setQueryParams = (params: any) => {
        this.queryParams = Object.assign({}, this.queryParams, params);
        this.fetchListData();
    };

    @action
    switchOrder = (_orderBy: string | undefined, _orderType: 'ascend' | 'descend' | undefined) => {
        if (this.queryParams.orderBy === _orderBy && this.queryParams.orderType === _orderType) {
            return;
        }
        this.queryParams = Object.assign({}, this.queryParams, {
            orderBy: _orderBy,
            orderType: _orderType,
            current: 1,
        });
        this.pageData = [];
        this.fetchListData();
    };

    fetchListData = flow(function* (this: auditPerformanAnalyseStore) {
        try {
            this.listLoading = true;
            let params = {
                page: {
                    current: this.queryParams.current,
                    size: this.queryParams.pageSize,
                },
            };
            if (this.queryParams.id?.length > 0) {
                params = Object.assign({}, params, {
                    id: this.queryParams.id,
                });
            }
            if (this.queryParams.cid?.length > 0) {
                params = Object.assign({}, params, {
                    cid: this.queryParams.cid,
                });
            }
            const { code, data } = yield singerRequest('apiQueryAuditList', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.pageData = records;
                this.queryParams = Object.assign({}, this.queryParams, {
                    current,
                    pageSize: size,
                    total,
                    id: this.queryParams.id,
                    cid: this.queryParams.cid,
                });
            }
        } catch (error) {
        } finally {
            this.listLoading = false;
        }
    });
}
