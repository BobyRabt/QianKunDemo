export default {
    // 商品档案分页查询
    apiGoodsList: {
        url: '/api/goods/page',
        method: 'post',
    },
    // 拉取商品档案（刷新后台数据）
    apiPullGoodsList: {
        url: '/api/goods/pull',
        method: 'post',
    },
    // 下发商品档案
    apiDistribute: {
        url: '/api/goods/push',
        method: 'post',
    },
    // 下发企业列表
    apiDistributeCompanyList: {
        url: '/api/goods/distribute-company-list',
        method: 'post',
    },
    // 商品管理-品牌列表
    apiGoodsBrandList: {
        url: '/api/goods/list-brand',
        method: 'get',
    },
    // 商品管理-类别树
    apiQueryCategoryTreeList: {
        url: '/api/goods/tree-category',
        method: 'get',
    },
};
