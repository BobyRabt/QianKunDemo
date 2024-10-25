import request from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

const PAGE_SIZE = 20;

export default class GoodsManagementStore {
    pageData: any[] = [
        { id: 1, goodsName: '五得利牛板筋500g', distributeCount: 2, },
        { id: 2, goodsName: '五得利精选面粉', distributeCount: 4, },
        { id: 3, goodsName: '五得利特级铁板烧', distributeCount: 5, },
    ];
    current: number = 1;
    total: number = 1;
    footer: any = {};

    // 选中数据
    selectedGoods: any[] = [];

    // 已下发数据
    distributedData: any[] = [];

    // 未下发数据
    noDistributedData: any[] = [];

    // 下发数据分页
    distributeCurrent: number = 1;

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setParams = (payload: any) => {
        for (const i in payload) {
            // @ts-ignore
            this[i] = payload[i];
        }
    };

    @action
    setSelectedGoods = (_goodsList: any[]) => {
        this.selectedGoods = _goodsList;
    }

    // 获取渠道列表
    queryGoodsList = flow(function* (this: GoodsManagementStore) {
        try {
            const params = {
                current: this.current,
                size: PAGE_SIZE,
            };
            const { code, data } = yield request('apiGoodsList', params);
            if (code === 0 && data) {
                const { footer, records, total } = data;
                this.pageData = records;
                this.footer = footer;
                this.total = total;
            }
        } catch {}
    });

    // 拉取（刷新后台数据）
    pullGoodsList = flow(function* (this: GoodsManagementStore) {
        try {
            const { code, data } = yield request('apiPullGoodsList', {});
            if (code === 0 && data) {
                // TODO
            }
        } catch {}
    });

    // 下发
    distribute = flow(function* (this: GoodsManagementStore) {
        try {
            const params = {
                companyIdList: [],
                goodsIdList: [],
            };
            const { code, data } = yield request('apiDistribute', params);
            if (code === 0 && data) {
                // TODO
            }
        } catch {}
    });

    // apiDistributeCompanyList
}
