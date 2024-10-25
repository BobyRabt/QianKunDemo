import request from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class GoodsManagementStore {

    // 商品部分数据
    searchKey: string = '';
    current: number = 1;
    pageSize: number = 10;
    total: number = 1;
    pageData: any[] = [
        { id: 1, goodsName: '五得利牛板筋500g', distributeCount: 2, },
        { id: 2, goodsName: '五得利精选面粉', distributeCount: 4, },
        { id: 3, goodsName: '五得利特级铁板烧', distributeCount: 5, },
    ];

    // 选中商品
    selectedGoods: any[] = [];

    // 下发部分数据
    distributedData: any[] = [];
    noDistributedData: any[] = [];
    distributeSearchKey: string = '';
    distributeCurrent: number = 1;
    distributePageSize: number = 1;
    distributeTotal: number = 1;

    // 选中商品
    selectedCompany: any[] = [];
    
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setSearchKey = (_search: string) => {
        this.searchKey = _search;
    };

    @action
    setCurrent = (_current: number) => {
        this.current = _current;
    }

    @action
    setPageSize = (_pageSize: number) => {
        this.pageSize = _pageSize;
    }

    @action
    setSelectedGoods = (_goodsList: any[]) => {
        this.selectedGoods = _goodsList;
    }

    @action
    setDistributeSearchKey = (_distributeSearchKey: string) => {
        this.distributeSearchKey = _distributeSearchKey;
    }

    @action
    setDistributeCurrent = (_distributecurrent: number) => {
        this.distributeCurrent = _distributecurrent;
    }

    @action
    setDistributePageSize = (_distributePageSize: number) => {
        this.distributePageSize = _distributePageSize;
    }

    @action
    setSelectedCompany = (_companys: any[]) => {
        this.selectedCompany = _companys;
    }

    // 获取渠道列表
    queryGoodsList = flow(function* (this: GoodsManagementStore) {
        try {
            const params = {
                current: this.current,
                size: this.pageSize,
                keyword: this.searchKey,
            };
            const { code, data } = yield request('apiGoodsList', params);
            if (code === 0 && data) {
                const { footer, records, total } = data;
                this.pageData = records;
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
    distributeCompanyList = flow(function* (this: GoodsManagementStore, isBatch: any, _hasDistributed: boolean) {
        try {
            const params: any = {
                companyName: this.distributeSearchKey,
                current: this.distributeCurrent,
                size: this.distributePageSize,
            };
            // 批量下发时不传
            if (!isBatch) {
                params['goodsId'] = this.selectedGoods;
                params['hasDistributed'] = _hasDistributed;
            }
            const { code, data } = yield request('apiDistributeCompanyList', params);
            if (code === 0 && data) {
                // TODO
            }
        } catch {}
    });
}
