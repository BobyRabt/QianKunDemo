import singerRequest from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class auditPerformanAnalyseDetailStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    pageColumns: any[] = [];
    queryParams = {
        id: '',
        current: 1,
        pageSize: 10,
        total: 0,
    };

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setQueryParams = (params: any) => {
        this.queryParams = Object.assign({}, this.queryParams, params);
    };

    fetchListHeader = flow(function* (this: auditPerformanAnalyseDetailStore) {
        try {
            const { code, data } = yield singerRequest('apiQueryAuditDetailHeader', {
                id: this.queryParams.id,
            });
            if (code === 0 && data) {
                this.pageColumns = data;
            }
        } catch (error) {}
    });

    fetchListData = flow(function* (this: auditPerformanAnalyseDetailStore) {
        try {
            this.listLoading = true;
            const params = {
                id: this.queryParams.id,
                page: {
                    current: this.queryParams.current,
                    size: this.queryParams.pageSize,
                },
            };
            const { code, data } = yield singerRequest('apiQueryAuditDetail', params);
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
