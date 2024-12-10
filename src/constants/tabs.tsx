import ChannelManagement from '@/pages/Enterprise/ChannelManagement';
import DownstreamEnterprise from '@/pages/Enterprise/DownstreamEnterprise';
import GoodsManagement from '@/pages/Enterprise/GoodsManagement';
import AuditPerformanAnalyse from '@/pages/HeadquarterSaas/AuditPerformanAnalyse';
import PromotionExecutionAnalyse from '@/pages/HeadquarterSaas/PromotionExecutionAnalyse';
import RebateImplementAnalyse from '@/pages/HeadquarterSaas/RebateImplementAnalyse';
import EmployeeList from '@/pages/SystemSetting/EmployeeList';
import PrivilegeSetting from '@/pages/SystemSetting/PrivilegeSetting';

export const allTabs: Tab[] = [
    {
        label: '下游企业',
        key: 'DownstreamEnterprise',
        component: DownstreamEnterprise,
        resourceKey: 'enterprise',
    },
    {
        label: '商品管理',
        key: 'GoodsManagement',
        component: GoodsManagement,
        resourceKey: 'enterprise',
    },
    {
        label: '渠道管理',
        key: 'ChannelManagement',
        component: ChannelManagement,
        resourceKey: 'enterprise',
    },
    {
        label: '员工列表',
        key: 'EmployeeList',
        component: EmployeeList,
        resourceKey: 'systemSetting',
    },
    {
        label: '权限管理',
        key: 'PrivilegeSetting',
        component: PrivilegeSetting,
        resourceKey: 'systemSetting',
    },
    {
        label: '促销执行分析',
        key: 'PromotionExecutionAnalyse',
        component: PromotionExecutionAnalyse,
        resourceKey: 'headquarterSaas',
    },
    {
        label: '返利执行分析',
        key: 'RebateImplementAnalyse',
        component: RebateImplementAnalyse,
        resourceKey: 'headquarterSaas',
    },
    {
        label: '稽核执行分析',
        key: 'AuditPerformanAnalyse',
        component: AuditPerformanAnalyse,
        resourceKey: 'headquarterSaas',
    },
    {
        label: '组合搭赠',
        key: 'marketCenter/promotion/list',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建组合搭赠',
        key: 'marketCenter/promotion/add',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑组合搭赠',
        key: 'marketCenter/promotion/edit',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '组合搭赠-编辑商品',
        key: 'marketCenter/promotion/combinedGoods',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '限时特价',
        key: 'marketCenter/salePromotion/list',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建特价方案',
        key: 'marketCenter/salePromotion/add',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑特价方案',
        key: 'marketCenter/salePromotion/edit',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '查看特价方案',
        key: 'marketCenter/salePromotion/promotionGoods',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '满赠',
        key: 'marketCenter/fullGift/list',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建满赠方案',
        key: 'marketCenter/fullGift/add',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑满赠方案',
        key: 'marketCenter/fullGift/edit',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '查看满赠方案',
        key: 'marketCenter/fullGift/giftGoods',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '满减',
        key: 'marketCenter/fullReduction/list',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建满减方案',
        key: 'marketCenter/fullReduction/add',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑满减方案',
        key: 'marketCenter/fullReduction/edit',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '查看满减方案',
        key: 'marketCenter/fullReduction/reductionGoods',
        resourceKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
];
