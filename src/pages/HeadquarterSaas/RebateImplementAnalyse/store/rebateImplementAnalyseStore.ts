import singerRequest from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class rebateImplementAnalyseStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    queryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
        cid: '',
        agreement_id: '',
        goods_id: '',
    };

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setQueryParams = (params: any) => {
        this.queryParams = Object.assign({}, this.queryParams, params);
        this.fetchListData();
    };

    fetchListData = flow(function* (this: rebateImplementAnalyseStore) {
        try {
            this.listLoading = true;
            let params = {
                page: {
                    current: this.queryParams.current,
                    size: this.queryParams.pageSize,
                },
            };
            if (this.queryParams.cid?.length > 0) {
                params = Object.assign({}, params, {
                    cid: this.queryParams.cid,
                });
            }
            if (this.queryParams.agreement_id?.length > 0) {
                params = Object.assign({}, params, {
                    agreement_id: this.queryParams.agreement_id,
                });
            }
            if (this.queryParams.goods_id?.length > 0) {
                params = Object.assign({}, params, {
                    goods_id: this.queryParams.goods_id,
                });
            }
            const { code, data } = yield singerRequest('apiQueryAgreementAchieve', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.queryParams = Object.assign({}, this.queryParams, {
                    current,
                    pageSize: size,
                    total,
                });
                let newArr: any[] = [];
                records.forEach((item: { detail: any[] }, index: number) => {
                    let newObj = item;
                    if (item.detail) {
                        item.detail.forEach((child, childIndex) => {
                            newArr.push({
                                ...newObj,
                                ...child,
                                rowSpan: childIndex === 0 ? item.detail.length : 0,
                                unusualOrder: index + 1,
                            });
                        });
                    }
                });
                this.pageData = newArr;
            }
        } catch (error) {
        } finally {
            this.listLoading = false;
        }
    });
}
