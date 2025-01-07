import ChannelManagement from '@/pages/Enterprise/ChannelManagement';
import CustomizedTag from '@/pages/Enterprise/CustomizedTag';
import DownstreamEnterprise from '@/pages/Enterprise/DownstreamEnterprise';
import GoodsManagement from '@/pages/Enterprise/GoodsManagement';
import AuditPerformanAnalyse from '@/pages/HeadquarterSaas/AuditPerformanAnalyse';
import AuditPerformanAnalyseDetail from '@/pages/HeadquarterSaas/AuditPerformanAnalyseDetail';
import PromotionExecutionAnalyse from '@/pages/HeadquarterSaas/PromotionExecutionAnalyse';
import RebateImplementAnalyse from '@/pages/HeadquarterSaas/RebateImplementAnalyse';
import EmployeeList from '@/pages/SystemSetting/EmployeeList';
import RoleAuthority from '@/pages/SystemSetting/RoleAuthority';
import RoleDetail from '@/pages/SystemSetting/RoleDetail';

export const allTabs: Tab[] = [
    {
        label: '下游企业',
        key: 'DownstreamEnterprise',
        component: DownstreamEnterprise,
        menuKey: 'enterprise',
    },
    {
        label: '商品管理',
        key: 'GoodsManagement',
        component: GoodsManagement,
        menuKey: 'enterprise',
    },
    {
        label: '渠道管理',
        key: 'ChannelManagement',
        component: ChannelManagement,
        menuKey: 'enterprise',
    },
    {
        label: '标签管理',
        key: 'CustomizedTag',
        component: CustomizedTag,
        menuKey: 'enterprise',
    },
    {
        label: '用户管理',
        key: 'EmployeeList',
        component: EmployeeList,
        menuKey: 'systemSetting',
    },
    {
        label: '角色权限',
        key: 'RoleAuthority',
        component: RoleAuthority,
        menuKey: 'systemSetting',
    },
    {
        label: '编辑角色',
        key: 'RoleDetail',
        component: RoleDetail,
        menuKey: 'systemSetting',
    },
    {
        label: '促销执行分析',
        key: 'PromotionExecutionAnalyse',
        component: PromotionExecutionAnalyse,
        menuKey: 'headquarterSaas',
    },
    {
        label: '返利执行分析',
        key: 'RebateImplementAnalyse',
        component: RebateImplementAnalyse,
        menuKey: 'headquarterSaas',
    },
    {
        label: '检核执行分析',
        key: 'AuditPerformanAnalyse',
        component: AuditPerformanAnalyse,
        menuKey: 'headquarterSaas',
    },
    {
        label: '检核执行明细',
        key: 'AuditPerformanAnalyseDetail',
        component: AuditPerformanAnalyseDetail,
        menuKey: 'headquarterSaas',
    },
    {
        label: '',
        key: 'hiddenTab',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
        closable: false,
        disabled: true,
    },
    {
        label: '组合搭赠',
        key: 'marketCenter/promotion/list',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建组合搭赠',
        key: 'marketCenter/promotion/add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑组合搭赠',
        key: 'marketCenter/promotion/edit',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '组合搭赠-编辑商品',
        key: 'marketCenter/promotion/combinedGoods',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '限时特价',
        key: 'marketCenter/salePromotion/list',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建特价方案',
        key: 'marketCenter/salePromotion/add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑特价方案',
        key: 'marketCenter/salePromotion/edit',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '查看特价方案',
        key: 'marketCenter/salePromotion/promotionGoods',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '满赠',
        key: 'marketCenter/fullGift/list',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建满赠方案',
        key: 'marketCenter/fullGift/add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑满赠方案',
        key: 'marketCenter/fullGift/edit',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '查看满赠方案',
        key: 'marketCenter/fullGift/giftGoods',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '满减',
        key: 'marketCenter/fullReduction/list',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建满减方案',
        key: 'marketCenter/fullReduction/add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '编辑满减方案',
        key: 'marketCenter/fullReduction/edit',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '查看满减方案',
        key: 'marketCenter/fullReduction/reductionGoods',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '返利方案',
        key: 'marketCenter/rebateRule/List',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建返利方案',
        key: 'marketCenter/rebateRule/Add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '市场核验',
        key: 'marketCenter/verifyTask/list',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '创建市场核验',
        key: 'marketCenter/verifyTask/add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '提成方案',
        key: 'marketCenter/commissionPlan/List',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
    {
        label: '提成方案新建',
        key: 'marketCenter/commissionPlan/Add',
        menuKey: 'headquarterSaas',
        mircoAppName: 'market-center',
        isMircoApp: true,
    },
];
