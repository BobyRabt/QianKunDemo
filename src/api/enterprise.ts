export default {
    // 渠道管理-渠道列表
    apiGetChannelTree: {
        url: '/api/channel/tree',
        method: 'get',
    },
    // 渠道管理-创建渠道
    apiCreateChannel: {
        url: '/api/channel/add',
        method: 'post',
    },
    // 渠道管理-删除渠道
    apiDeleteChannel: {
        url: '/api/channel/delete',
        method: 'post',
    },
    // 渠道管理-更新渠道
    apiUpdateChannel: {
        url: '/api/channel/update',
        method: 'post',
    },
    // 下游企业-列表
    apiQueryDownstreamEnterpriseList: {
        url: '/api/subCompany/page',
        method: 'post',
    },
    // 下游企业-新增
    apiAddDownstreamEnterprise: {
        url: '/api/subCompany/add',
        method: 'post',
    },
    // 下游企业-绑定
    apiBindDownstreamEnterprise: {
        url: '/api/subCompany/bind',
        method: 'post',
    },
    // 下游企业-列表
    apiUnbindDownstreamEnterprise: {
        url: '/api/subCompany/unbind',
        method: 'post',
    },
    // 下游企业-仓库列表
    apiQueryDownstreamWarehouseList: {
        url: '/api/subCompanyConfig/query-down-warehouse-list',
        method: 'get',
    },
    // 下游企业-客户列表
    apiQueryDownstreamConsumerList: {
        url: '/api/subCompanyConfig/query-top-consumer-list',
        method: 'get',
    },
    // 下游企业-采销协同查询
    apiQueryDownstreamEnterpriseConfig: {
        url: '/api/subCompanyConfig/query',
        method: 'get',
    },
    // 下游企业-采销协同保存
    apiSaveDownstreamEnterpriseConfig: {
        url: '/api/subCompanyConfig/config/save',
        method: 'post',
    },
    // 下游企业-导入
    apiImportDownstreamEnterprise: {
        url: '/api/subCompany/import-by-excel',
        method: 'post',
    },
    // 下游企业-渠道列表
    apiDownstreamEnterpriseChannelList: {
        url: '/api/subCompany/list-channel',
        method: 'get',
    },
    // 下游企业-层级列表
    apiDownstreamEnterpriseLevelList: {
        url: '/api/subCompany/list-level',
        method: 'get',
    },
    // 下游企业-移交客户列表
    apiQueryHandoverCustomerList: {
        url: '/api/store-transfer/mamba-store-page-list',
        method: 'post',
    },
    // 下游企业-保存移交客户
    apiSaveHandoverCustomer: {
        url: '/api/store-transfer/transfer',
        method: 'post',
    },
    // 下游企业-移交客户片区列表
    apiMambaStoreAreaList: {
        url: '/api/store-transfer/mamba-store-area-list',
        method: 'get',
    },
    // 下游企业-移交客户业务员列表
    apiMambaStoreUserList: {
        url: '/api/store-transfer/mamba-user-list',
        method: 'get',
    },
    //自定义标签-列表
    aipQueryTagList: {
        url: '/api/tag/list',
        method: 'post',
    },
    //自定义标签-保存
    apiSaveTagrData: {
        url: '/api/tag/save',
        method: 'post',
    },
    // 下游企业-编辑
    apiUpdateEnterprise: {
        url: '/api/subCompany/update',
        method: 'post',
    },
    // 下游企业-删除
    apiDeleteEnterpriseById: {
        url: '/api/subCompany/delete',
        method: 'post',
    },
    // 下游企业-省市区列表
    apiSubCompanyRegionList: {
        url: '/api/subCompany/list-region',
        method: 'get',
    },
    //刷新促销活动档案
    apiUpdatePromotionList: {
        url: '/api/doc/refresh/sg-promotion',
        method: 'post',
        mock: false,
    },
    apiQueryPollResult: {
        url: '/api/doc/refresh/task-status',
        method: 'post',
        mock: false,
    },
    //促销活动列表
    apiQueryPromotionList: {
        url: '/api/dict/sg-promotion-list',
        method: 'post',
    },
};
