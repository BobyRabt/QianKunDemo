import request from '@/utils/request';
import { message } from 'antd';
import { action, flow, makeAutoObservable } from 'mobx';

export default class GoodsManagementStore {
    // 商品部分数据
    searchKey: string = '';
    current: number = 1;
    pageSize: number = 10;
    total: number = 1;
    pageData: any[] = [];
    brandName: string = '';
    categoryChain: string = '';

    // 选中商品
    selectedGoods: any[] = [];

    // 下发部分数据
    distributedData: any[] = [];
    noDistributedData: any[] = [];
    distributeSearchKey: string = '';
    distributeCurrent: number = 1;
    distributePageSize: number = 10;
    distributeTotal: number = 0;

    // 选中下游企业
    selectedCompany: any[] = [];

    // 类别树
    categoryTree: any[] = [];

    // 选中类别
    selectCategoryChain: string = '';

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
    };

    @action
    setPageSize = (_pageSize: number) => {
        this.pageSize = _pageSize;
    };

    @action
    setSelectedGoods = (_goodsList: any[]) => {
        this.selectedGoods = _goodsList;
    };

    @action
    setDistributeSearchKey = (_distributeSearchKey: string) => {
        this.distributeSearchKey = _distributeSearchKey;
    };

    @action
    setDistributeCurrent = (_distributecurrent: number) => {
        this.distributeCurrent = _distributecurrent;
    };

    @action
    setDistributePageSize = (_distributePageSize: number) => {
        this.distributePageSize = _distributePageSize;
    };

    @action
    setSelectedCompany = (_companys: any[]) => {
        this.selectedCompany = _companys;
    };

    @action
    setBrandName = (_brandName: string) => {
        this.brandName = _brandName;
    };

    @action
    setCategoryChain = (_categoryChain: string) => {
        this.categoryChain = _categoryChain;
    };

    // 获取渠道列表
    queryGoodsList = flow(function* (this: GoodsManagementStore) {
        try {
            const params = {
                current: this.current,
                size: this.pageSize,
                keyword: this.searchKey,
                brandName: this.brandName,
                categoryChain: this.categoryChain,
            };
            const { code, data } = yield request('apiGoodsList', params);
            if (code === 0 && data) {
                const { records, total } = data;
                this.pageData = records;
                this.total = total;
            }
        } catch {}
    });

    // 拉取（刷新后台数据）
    pullGoodsList = flow(function* (this: GoodsManagementStore) {
        try {
            const { code } = yield request('apiPullGoodsList', {});
            if (code === 0) {
                message.success('刷新成功，稍后数据即会更新');
            }
        } catch {}
    });

    // 下发
    distribute = flow(function* (this: GoodsManagementStore, subParams?: any) {
        try {
            const params = {
                companyIdList: this.selectedCompany,
                goodsIdList: this.selectedGoods,
            };
            return request('apiDistribute', { ...params, ...(subParams || {}) });
        } catch {}
    });

    // apiDistributeCompanyList
    distributeCompanyList = flow(function* (
        this: GoodsManagementStore,
        isBatch: any,
        _hasDistributed: boolean,
        subParams?: any,
    ) {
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
            const { code, data } = yield request('apiDistributeCompanyList', {
                ...params,
                ...(subParams || {}),
            });
            if (code === 0 && data) {
                const { records, total } = data;
                if (_hasDistributed) {
                    this.distributedData = records;
                } else {
                    this.noDistributedData = records;
                }
                this.distributeTotal = total;
            } else {
                this.distributeTotal = 0;
            }
        } catch {}
    });

    // 获取类别树
    queryCategoryTreeList = flow(function* (this: GoodsManagementStore) {
        try {
            const { code, data } = yield request('apiQueryCategoryTreeList', {});
            if (code === 0 && data) {
                this.categoryTree = [data];
            }
        } catch {}
    });
}
