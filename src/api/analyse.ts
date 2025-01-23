export default {
    // 检核执行分析任务筛选
    apiQueryAuditListAll: {
        url: '/api/audit/list',
        method: 'post',
    },
    // 检核执行分析列表
    apiQueryAuditList: {
        url: '/api/audit/task-info',
        method: 'post',
    },
    // 检核执行明细表头
    apiQueryAuditDetailHeader: {
        url: '/api/audit/header',
        method: 'post',
    },
    // 检核执行明细列表
    apiQueryAuditDetail: {
        url: '/api/audit/detail',
        method: 'post',
    },
    // 返利执行分析
    apiQueryAgreementAchieve: {
        url: '/api/agreement-achieve/info',
        method: 'post',
    },
    // 商品列表（不归一）
    apiOriginGoodsList: {
        url: '/api/dict/goods-list',
        method: 'post',
    },
    // 返利方案列表
    apiAgreementAchieveList: {
        url: '/api/agreement-achieve/list',
        method: 'post',
    },
};
