import request from '@/utils/request';
import { message } from 'antd';
import { action, flow, makeAutoObservable } from 'mobx';

interface QueryParams {
    current: number;
    pageSize: number;
    total: number;
    region: string[];
    province?: string;
    city?: string;
    district?: string;
}

export default class DownstreamEnterpriseStore {
    addEnterpriseModal: boolean = false; //创建下游企业弹窗
    updateEnterpriseModal: boolean = false; //编辑下游企业弹窗
    syncGoodsModal: boolean = false; // 商品列表弹窗
    synConfigureModal: boolean = false; //采销协同弹窗
    customerModal: boolean = false; //采销协同-客户选择弹窗
    handoverCustomerModal: boolean = false; //移交客户弹窗
    dataSource = [];
    queryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
        region: [],
    };
    warehouseList: [] = []; //采销协同仓库列表
    consumerList: [] = []; //采销协同客户列表
    downWarehouseId = null; //仓库id
    topConsumerId = null; //客户id
    customerQueryParams = {
        keyword: '',
        current: 1,
        pageSize: 50,
        total: 0,
        loading: false,
    };
    selectCompId = null; //选择的下游企业id
    importModal: boolean = false; //导入弹窗
    regionList: [] = []; //省市区列表
    subCompanyId = null; //下游企业id
    goodsPageData: [] = []; //商品档案列表
    goodsQueryParams = {
        current: 1,
        pageSize: 50,
        total: 0,
    };
    goodsLoading: boolean = false;
    authCompList = []; //已授权下游企业
    authCompQueryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
        keyword: '',
        bindStatus: 'YES',
    };
    handoverCustomerList = []; //待移交客户列表
    selectHandoverCustomers = []; //选择的待移交客户
    handoverQueryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
        queryText: '',
        areaIds: '',
        consumerManagerIds: '',
    };
    fromCidName: string = ''; //移交来源企业名称
    fromCid: number = 0; //移交来源企业id
    toCid: number = 0; //移交目标企业id

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setParams = (payload: any) => {
        // eslint-disable-next-line guard-for-in
        for (const i in payload) {
            this[i] = payload[i];
        }
    };

    // 获取下游企业列表
    queryDownstreamEnterpriseList = flow(function* (this: DownstreamEnterpriseStore) {
        try {
            let params: QueryParams = Object.assign({}, this.queryParams, {
                size: this.queryParams.pageSize,
            });
            if (this.queryParams?.region?.length > 0) {
                params.province = this.queryParams.region[0] || '';
                params.city = this.queryParams.region[1] || '';
                params.district = this.queryParams.region[2] || '';
            }
            const { code, data } = yield request('apiQueryDownstreamEnterpriseList', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.dataSource = records;
                this.queryParams = {
                    current,
                    pageSize: size,
                    total,
                    region: this.queryParams.region,
                };
            }
        } catch {}
    });

    // 新建下游企业
    addDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiAddDownstreamEnterprise', param);
            if (code === 0) {
                message.success('新建成功');
                this.addEnterpriseModal = false;
                this.queryDownstreamEnterpriseList();
            }
        } catch {}
    });

    // 绑定下游企业-发送短信
    bindDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiBindDownstreamEnterprise', param);
            if (code === 0) {
                message.success('授权短信已发送，等待企业联系人授权！');
                this.queryDownstreamEnterpriseList();
            } else {
                message.error('授权短信发送失败，请稍后重试！');
            }
        } catch {}
    });

    // 解绑下游企业
    unbindDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiUnbindDownstreamEnterprise', param);
            if (code === 0) {
                message.success('解绑成功');
                this.queryDownstreamEnterpriseList();
            } else {
                message.error('解绑失败，请稍后重试！');
            }
        } catch {}
    });

    // 查询仓库列表
    queryDownstreamWarehouseList = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code, data } = yield request('apiQueryDownstreamWarehouseList', param);
            if (code === 0) {
                this.warehouseList = data;
            }
        } catch {}
    });

    // 查询客户列表-分页
    queryDownstreamConsumerList = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            this.customerQueryParams.loading = true;
            const params = Object.assign(
                {},
                this.customerQueryParams,
                { subCompanyId: this.selectCompId, size: this.customerQueryParams.pageSize },
                param,
            );
            const {
                code,
                data,
                message: msg,
            } = yield request('apiQueryDownstreamConsumerList', params);
            if (code === 0) {
                const { current, records, size, total } = data;
                //选择客户弹窗的数据不拼接
                if (!!param.isTable) {
                    this.consumerList = records;
                } else {
                    this.consumerList = this.consumerList.concat(records);
                }
                this.customerQueryParams = {
                    keyword: this.customerQueryParams.keyword,
                    current,
                    pageSize: size,
                    total,
                    loading: false,
                };
            } else {
                message.error(msg);
            }
        } catch {
        } finally {
            this.customerQueryParams.loading = false;
        }
    });

    // 查询配置详情
    queryDownstreamEnterpriseConfig = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code, data } = yield request('apiQueryDownstreamEnterpriseConfig', param);
            if (code === 0) {
                const { downWarehouseId, topConsumerId } = data;
                this.downWarehouseId = downWarehouseId;
                this.topConsumerId = topConsumerId;
            }
        } catch {}
    });

    // 保存配置详情
    saveDownstreamEnterpriseConfig = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiSaveDownstreamEnterpriseConfig', param);
            if (code === 0) {
                message.success('保存成功');
                this.synConfigureModal = false;
                this.queryDownstreamEnterpriseList();
            }
        } catch {}
    });

    // 保存配置详情
    importDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiImportDownstreamEnterprise', param, {
                'Content-Type': 'multipart/form-data',
            });
            if (code === 0) {
                message.success('导入成功');
                this.importModal = false;
                this.queryDownstreamEnterpriseList();
            }
        } catch {}
    });

    // 编辑下游企业
    updateEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiUpdateEnterprise', param);
            if (code === 0) {
                message.success('编辑成功');
                this.addEnterpriseModal = false;
                this.queryDownstreamEnterpriseList();
            }
        } catch {}
    });

    // 删除下游企业
    deleteEnterpriseById = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            return yield request('apiDeleteEnterpriseById', param);
        } catch (error) {
            console.error(error);
        }
    });

    // 下游企业省市区
    querySubCompanyRegionList = flow(function* (this: DownstreamEnterpriseStore) {
        try {
            const { code, data } = yield request('apiSubCompanyRegionList', {});
            if (code === 0 && data) {
                this.regionList = data;
            }
        } catch (error) {
            console.error(error);
        }
    });

    // 获取渠道列表
    queryGoodsList = flow(function* (this: DownstreamEnterpriseStore) {
        try {
            this.goodsLoading = true;
            const params = {
                current: this.goodsQueryParams.current,
                size: this.goodsQueryParams.pageSize,
                subCompanyId: this.subCompanyId,
            };
            const { code, data } = yield request('apiGoodsList', params);
            if (code === 0 && data) {
                const { records, total, current, size } = data;
                this.goodsPageData = records;
                this.goodsQueryParams = { total, current, pageSize: size };
            }
        } catch {
        } finally {
            this.goodsLoading = false;
        }
    });

    //获取已授权的下游企业列表
    queryAuthCompList = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            let params = Object.assign({}, this.authCompQueryParams, param, {
                size: this.authCompQueryParams.pageSize,
            });
            const { code, data } = yield request('apiQueryDownstreamEnterpriseList', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.authCompList = records.filter(
                    (item: { cid: number }) => item.cid !== this.fromCid,
                );
                this.authCompQueryParams = {
                    current,
                    pageSize: size,
                    total,
                    keyword: this.authCompQueryParams.keyword,
                    bindStatus: 'YES',
                };
            }
        } catch {}
    });

    //获取待移交客户列表
    queryHandoverCustomerList = flow(function* (this: DownstreamEnterpriseStore) {
        try {
            let params = Object.assign({}, this.handoverQueryParams, {
                size: this.handoverQueryParams.pageSize,
                fromCid: this.fromCid,
                toCid: this.toCid,
            });
            if (this.handoverQueryParams.areaIds.length > 0) {
                params = Object.assign({}, params, {
                    areaIds: this.handoverQueryParams.areaIds.split(','),
                });
            } else {
                params = Object.assign({}, params, {
                    areaIds: [],
                });
            }
            if (this.handoverQueryParams.consumerManagerIds.length > 0) {
                params = Object.assign({}, params, {
                    consumerManagerIds: this.handoverQueryParams.consumerManagerIds.split(','),
                });
            } else {
                params = Object.assign({}, params, {
                    consumerManagerIds: [],
                });
            }
            const { code, data } = yield request('apiQueryHandoverCustomerList', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.handoverCustomerList = records;
                this.handoverQueryParams = {
                    current,
                    pageSize: size,
                    total,
                    queryText: this.handoverQueryParams.queryText,
                    areaIds: this.handoverQueryParams.areaIds,
                    consumerManagerIds: this.handoverQueryParams.consumerManagerIds,
                };
            }
        } catch {}
    });

    @action
    clearModalData = () => {
        this.fromCid = 0;
        this.toCid = 0;
        this.selectHandoverCustomers = [];
        this.handoverCustomerList = [];
        this.handoverQueryParams = {
            current: 1,
            pageSize: 10,
            total: 0,
            queryText: '',
            areaIds: '',
            consumerManagerIds: '',
        };
    };

    //保存移交客户
    saveHandoverCustomer = flow(function* (this: DownstreamEnterpriseStore) {
        try {
            const params = {
                storeIds: this.selectHandoverCustomers,
                fromCid: this.fromCid,
                toCid: this.toCid,
            };
            const { code, data, message: msg } = yield request('apiSaveHandoverCustomer', params);
            if (code === 0) {
                this.handoverCustomerModal = false;
                this.clearModalData();
                const { successCount, failList } = data;
                const info = `移交成功${successCount || 0}个客户，失败${failList?.length || 0}个客户`;
                message.info(info);
            } else {
                message.error(msg);
            }
        } catch {}
    });
}
