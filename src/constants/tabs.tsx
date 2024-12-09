import ChannelManagement from '@/pages/Enterprise/ChannelManagement';
import DownstreamEnterprise from '@/pages/Enterprise/DownstreamEnterprise';
import GoodsManagement from '@/pages/Enterprise/GoodsManagement';
import AuditPerformanAnalyse from '@/pages/HeadquarterSaas/AuditPerformanAnalyse';
import PromotionExecutionAnalyse from '@/pages/HeadquarterSaas/PromotionExecutionAnalyse';
import RebateImplementAnalyse from '@/pages/HeadquarterSaas/RebateImplementAnalyse';
import EmployeeList from '@/pages/SystemSetting/EmployeeList';
import PrivilegeSetting from '@/pages/SystemSetting/PrivilegeSetting';
import { MicroAppWithMemoHistory } from '@umijs/max';

export const allTabs: Tab[] = [
    {
        label: '下游企业',
        key: 'DownstreamEnterprise',
        component: DownstreamEnterprise,
    },
    {
        label: '商品管理',
        key: 'GoodsManagement',
        component: GoodsManagement,
    },
    {
        label: '渠道管理',
        key: 'ChannelManagement',
        component: ChannelManagement,
    },
    {
        label: '员工列表',
        key: 'EmployeeList',
        component: EmployeeList,
        resourcekey: 'systemSetting',
    },
    {
        label: '权限管理',
        key: 'PrivilegeSetting',
        component: PrivilegeSetting,
        resourcekey: 'systemSetting',
    },
    {
        label: '促销执行分析',
        key: 'PromotionExecutionAnalyse',
        component: PromotionExecutionAnalyse,
        resourcekey: 'headquarterSaas',
    },
    {
        label: '返利执行分析',
        key: 'RebateImplementAnalyse',
        component: RebateImplementAnalyse,
        resourcekey: 'headquarterSaas',
    },
    {
        label: '稽核执行分析',
        key: 'AuditPerformanAnalyse',
        component: AuditPerformanAnalyse,
        resourcekey: 'headquarterSaas',
    },
    {
        label: '组合搭赠',
        key: '/marketCenter/promotion/list',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/promotion/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '创建组合搭赠',
        key: '/marketCenter/promotion/add',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/promotion/add' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '编辑组合搭赠',
        key: '/marketCenter/promotion/edit',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/promotion/edit' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '组合搭赠-编辑商品',
        key: '/marketCenter/promotion/combinedGoods',
        component: () => (
            <MicroAppWithMemoHistory
                name='market-center'
                url='/marketCenter/promotion/combinedGoods'
            />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '限时特价',
        key: '/marketCenter/salePromotion/list',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/salePromotion/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '创建特价方案',
        key: '/marketCenter/salePromotion/add',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/salePromotion/add' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '编辑特价方案',
        key: '/marketCenter/salePromotion/edit',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/salePromotion/edit' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '查看特价方案',
        key: '/marketCenter/salePromotion/promotionGoods',
        component: () => (
            <MicroAppWithMemoHistory
                name='market-center'
                url='/marketCenter/salePromotion/promotionGoods'
            />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '满赠',
        key: '/marketCenter/fullGift/list',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullGift/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '创建满赠方案',
        key: '/marketCenter/fullGift/add',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullGift/add' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '编辑满赠方案',
        key: '/marketCenter/fullGift/edit',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullGift/edit' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '查看满赠方案',
        key: '/marketCenter/fullGift/giftGoods',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullGift/giftGoods' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '满减',
        key: '/marketCenter/fullReduction/list',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullReduction/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '创建满减方案',
        key: '/marketCenter/fullReduction/add',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullReduction/add' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '编辑满减方案',
        key: '/marketCenter/fullReduction/edit',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullReduction/edit' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '查看满减方案',
        key: '/marketCenter/fullReduction/reductionGoods',
        component: () => (
            <MicroAppWithMemoHistory
                name='market-center'
                url='/marketCenter/fullReduction/reductionGoods'
            />
        ),
        resourcekey: 'headquarterSaas',
    },
];
