import { request } from '@/utils/request';
import { message } from 'antd';
import { action, flow, makeAutoObservable } from 'mobx';

export default class promotionExecutionAnalyseStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    queryParams = {
        beginDate: '',
        endDate: '',
        cidList: '',
        sg_promotion_id: '',
        current: 1,
        pageSize: 10,
        total: 0,
        orderBy: '',
        orderType: '',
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

    fetchListData = flow(function* (this: promotionExecutionAnalyseStore) {
        try {
            this.listLoading = true;
            const cid =
                this.queryParams?.cidList?.length > 0
                    ? { cid: this.queryParams?.cidList.split(',') }
                    : null;
            const sg_promotion_id =
                this.queryParams?.sg_promotion_id.length > 0
                    ? { sg_promotion_id: this.queryParams?.sg_promotion_id.split(',') }
                    : null;
            const queryObj = {
                ...cid,
                ...sg_promotion_id,
            };
            const params = {
                indicator:
                    'uni_promo_sales_gift_amt,uni_promo_sales_gift_mix_unit_qty,uni_promo_sales_main_amt,uni_promo_sales_main_mix_unit_qty,uni_promo_order_bill_cnt,uni_promo_order_store_cnt,uni_promo_total_store_cnt,uni_promo_sales_gift_cost_amt',
                dateRange: {
                    beginDate: this.queryParams?.beginDate,
                    endDate: this.queryParams?.endDate,
                },
                page: {
                    current: this.queryParams?.current,
                    size: this.queryParams?.pageSize,
                    orderBy: this.queryParams?.orderBy,
                    orderType: { ascend: 'asc', descend: 'desc' }[this.queryParams?.orderType],
                },
                condition: {
                    in: queryObj,
                    match: {},
                },
                groupBy: ['cid', 'sg_promotion'],
                having: [],
                showType: 'fact',
            };

            const { code, data } = yield request('apiQueryIndicatorListByType', params);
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

    updatePromotionList = flow(function* (this: promotionExecutionAnalyseStore) {
        try {
            const { code, data } = yield request('apiUpdatePromotionList', {});
            if (code === 0 && data) {
                this.taskId = data;
                this.pollFlag = true;
                this.startPolling();
            }
        } catch (error) {}
    });

    //开始轮询
    startPolling = () => {
        try {
            const polling = setInterval(() => {
                if (this.pollFlag) {
                    this.queryPollResult();
                } else {
                    clearInterval(polling);
                }
            }, 30000);
        } catch (e) {}
    };

    //查询刷新的轮询结果
    queryPollResult = flow(function* (this: promotionExecutionAnalyseStore) {
        try {
            const { code, data } = yield request('apiQueryPollResult', {
                taskId: this.taskId,
            });
            if (code === 0 && data) {
                if (data === 'OK') {
                    this.fetchListData();
                    this.pollFlag = false;
                    message.success('刷新成功');
                } else if (data === 'FAIL') {
                    message.error('刷新失败，请重试');
                    this.pollFlag = false;
                } else {
                    //pending状态不做处理
                }
            }
        } catch (error) {}
    });
}
