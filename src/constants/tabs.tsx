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
        key: 'promotion',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/promotion/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '限时特价',
        key: 'salePromotion',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/salePromotion/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '满赠',
        key: 'fullGift',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullGift/list' />
        ),
        resourcekey: 'headquarterSaas',
    },
    {
        label: '满减',
        key: 'fullReduction',
        component: () => (
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/fullReduction/list' />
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
            <MicroAppWithMemoHistory name='market-center' url='/marketCenter/promotion/combinedGoods' />
        ),
        resourcekey: 'headquarterSaas',
    },
];
