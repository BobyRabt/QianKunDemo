import { IconFont } from '@/components';
import { allTabs } from '@/constants/tabs';
import { authSphereRequest } from '@/utils/request';
import { MicroAppWithMemoHistory } from '@umijs/max';
import type { MenuProps } from 'antd';
import { ItemType } from 'antd/es/menu/interface';
import { cloneDeep } from 'lodash';
import { action, flow, makeAutoObservable } from 'mobx';
import UserInfoStore from './UserInfoStore';

type MenuItem = Required<MenuProps>['items'][number];

enum defaultMenuKey {
    'home' = '',
    'enterprise' = 'DownstreamEnterprise',
    'headquarterSaas' = 'marketCenter/promotion/list',
    'market-center' = '',
    'singer-pc' = '',
    'systemSetting' = 'RoleAuthority',
}

enum MenuCode {
    'home' = '1001',
    'enterprise' = '1002',
    'headquarterSaas' = '1003',
    'singer-pc' = '1004',
    'systemSetting' = '1005',
}

const getItem = (
    label: React.ReactNode,
    key: React.Key,
    icon?: React.ReactNode,
    children?: MenuItem[],
): MenuItem => {
    return {
        key,
        icon,
        children,
        label,
    } as MenuItem;
};

class GlobalStore {
    curMenuKey: MenuKey = 'enterprise'; //根据资源类型切换对应的menu
    curTabs: Tab[] = []; // 当前已打开的Tab列表(根据资源列表区分)
    tabs: Tab[] = []; // 当前已打开的Tab列表
    menuItems: MenuProps['items'] = [];
    // menuItems: MenuProps['items'] = [
    //     getItem('下游企业', 'DownstreamEnterprise', <IconFont type='icon-qiye1' />),
    //     getItem('商品管理', 'GoodsManagement', <IconFont type='icon-shangpin' />),
    //     getItem('渠道管理', 'ChannelManagement', <IconFont type='icon-qudao' />),
    // ];

    menuItemsSinger: MenuProps['items'] = [
        getItem('下游企业', 'DownstreamEnterprise', <IconFont type='icon-qiye1' />),
        getItem('渠道管理', 'ChannelManagement', <IconFont type='icon-qudao' />),
    ];
    activeKeyforSaas: number = 1;

    setMenuItems = (menuItems: ItemType[]) => {
        this.menuItems = menuItems;
    };

    // 设置当前访问的资源
    @action
    setCurMenuKey = (key: MenuKey) => {
        this.curMenuKey = key;
    };

    // 根据资源类型区分首次打开tab项
    getDefaultTabs = () => {
        let filterTabs = this.tabs.filter((i: any) => i?.menuKey === this.curMenuKey);
        if (filterTabs && filterTabs.length === 0) {
            filterTabs = [this.buildTab(this.getDefaultMenuKey(), {})!!];
            this.tabs = [...this.tabs, ...filterTabs];
        } else {
            this.activeTabKey = filterTabs[0].key;
            this.activeMenuKey = filterTabs[0].key;
        }
        return filterTabs;
    };

    // tabs更新时过滤当前资源对应的tab
    getCurTabs = () => {
        this.curTabs = this.tabs.filter((i: any) => i?.menuKey === this.curMenuKey);
    };

    // 根据登录应用类型，返回左右Menu菜单
    getMenuItems = () => {
        if (UserInfoStore?.singerPlusVersion === 'SubComp') {
            return this.menuItemsSinger;
        }
        return this.menuItems;
    };

    // 获取默认菜单项
    getDefaultMenuKey = () => {
        if (!UserInfoStore.userInfo) {
            return '';
        }
        //根据资源类型区分默认菜单项
        const curMenuKey = defaultMenuKey[this.curMenuKey] || '';
        return curMenuKey;
    };
    @action
    getMenuByResource = () => {
        const menu = [
            {
                key: 'DownstreamEnterprise',
                label: '下游企业',
                resourceKey: 'enterprise',
                icon: 'icon-qiye1',
            },
            {
                key: 'GoodsManagement',
                label: '商品管理',
                resourceKey: 'enterprise',
                icon: 'icon-shangpin',
            },
            {
                key: 'ChannelManagement',
                label: '渠道管理',
                resourceKey: 'enterprise',
                icon: 'icon-qudao',
            },
            {
                key: 'CustomizedTag',
                label: '自定义标签',
                resourceKey: 'enterprise',
                icon: 'icon-qudao',
            },
            {
                key: 'markertCenter',
                label: '营销通',
                resourceKey: 'headquarterSaas',
                icon: 'icon-yingxiaotong',
                children: [
                    {
                        key: 'promotions',
                        label: '促销活动',
                        children: [
                            {
                                key: 'marketCenter/promotion/list',
                                label: '组合搭赠',
                            },
                            {
                                key: 'marketCenter/salePromotion/list',
                                label: '限时特价',
                            },
                            {
                                key: 'marketCenter/fullGift/list',
                                label: '满赠',
                            },
                            {
                                key: 'marketCenter/fullReduction/list',
                                label: '满减',
                            },
                            {
                                key: 'marketCenter/rebateRule/list',
                                label: '返利方案',
                            },
                            {
                                key: 'marketCenter/verifyTask/list',
                                label: '市场核验',
                            },
                            {
                                key: 'marketCenter/commissionPlan/list',
                                label: '规则模版',
                            },
                        ],
                    },
                ],
            },
            {
                key: 'saas',
                label: '进销存',
                resourceKey: 'headquarterSaas',
                icon: 'icon-jinxiaocun',
            },
            {
                key: 'headquarterReport',
                label: '总部报表',
                resourceKey: 'headquarterSaas',
                icon: 'icon-zongbubaobiao',
                children: [
                    {
                        key: 'PromotionExecutionAnalyse',
                        label: '促销执行分析',
                    },
                    {
                        key: 'RebateImplementAnalyse',
                        label: '返利执行分析',
                    },
                    {
                        key: 'AuditPerformanAnalyse',
                        label: '稽核执行分析',
                    },
                ],
            },
            {
                key: 'userManagement',
                label: '用户权限管理',
                resourceKey: 'systemSetting',
                icon: 'icon-yonghuguanli',
                children: [
                    {
                        key: '',
                        label: '角色权限',
                    },
                    {
                        key: 'EmployeeList',
                        label: '用户管理',
                    },
                ],
            },
        ];
        const curMenu = menu.filter((i: any) => i?.resourceKey === this.curMenuKey);
        return curMenu;
        // const curMenuCode = MenuCode[this.curMenuKey];
        // const curMenu = this.menuItems?.filter((i: any) => i?.code === curMenuCode);
        // if (curMenu && curMenu.length > 0) {
        //     const menuItems = curMenu[0]?.children || [];
        //     return menuItems;
        // }
        // return [];
    };

    // Tab是否在Menu菜单中
    // 目前有一部分Tab是下钻页面，不在左侧的Menu菜单中
    isTabWithMenu = (tabKey: string): boolean => {
        const find = this.findMenuByKey(this.getMenuItems(), tabKey);
        return !!find;
    };

    // 仅仅用于判断Tab是否在Menu菜单中
    findMenuByKey = (menus: MenuProps['items'], key: string): any => {
        let find: any = null;
        const filters = menus?.filter((i: any) => i?.type !== 'divider');
        if (!filters?.length) {
            return undefined;
        }
        for (let i = 0; i < filters?.length; i++) {
            const item: any = filters[i];
            if (item?.key === key) {
                find = item;
                break;
            }
            if (item?.children?.length) {
                const findChild = this.findMenuByKey(item?.children, key);
                if (!!findChild && findChild.key === key) {
                    find = item;
                    break;
                }
            }
        }
        return find;
    };

    // 构建一个固定的Tab项
    @action
    buildTab = (key: string, params: any) => {
        const find = allTabs.find((i) => i?.key === key);
        if (find) {
            const clone = cloneDeep(find);
            if (find.isMircoApp && find.mircoAppName) {
                clone.children = (
                    <MicroAppWithMemoHistory
                        name={find.mircoAppName}
                        url={'/micro'}
                        page={find.key}
                        pageData={params}
                        activeKey={this.activeKeyforSaas}
                    />
                );
                this.activeKeyforSaas = ++this.activeKeyforSaas;
            } else {
                clone.children = <find.component {...params} />;
            }
            return clone;
        }
        return undefined;
    };

    // 目前走到这个方法的，都属于「多开」场景
    // 一个Tab页，在allTabs中存在，但是需要多开
    // key的结尾一定有id后缀
    // 如果没有，在现阶段的实现中不作处理
    buildFreeTab = (key: string, title: string, params: any) => {
        if (!key || !key.includes('-')) {
            // 将来可能会有这种场景，但目前不作处理
            return;
        }
        // CustomizedReportDisplay-12，取-前面的部分
        const originKey = key.split('-')[0];
        const find = allTabs.find((i) => i?.key === originKey);
        if (find) {
            const clone = cloneDeep(find);
            clone.key = key;
            clone.label = title;
            if (typeof clone.component === 'function') {
                clone.children = <clone.component {...params} />;
            } else {
                console.error(`Component for key ${originKey} is not a valid function`);
            }
            return clone;
        }
        return undefined;
    };

    // 当前激活的Menu
    activeMenuKey: string = this.getDefaultMenuKey();
    @action
    setActiveMenuKey = (_key: string) => {
        this.activeMenuKey = _key;
    };

    // 当前激活的Tab
    activeTabKey: string = this.getDefaultMenuKey();
    @action
    setActiveTabKey = (_key: string) => {
        this.activeTabKey = _key;
    };

    @action
    addTab = (_key: string, params: any): string => {
        const newTab = this.buildTab(_key, params);
        if (newTab) {
            this.tabs = [...this.tabs, newTab];
            return _key;
        }
        return '';
    };
    @action
    addFreeTab = (_key: string, _title: string, params: any): string => {
        const newTab = this.buildFreeTab(_key, _title, params);
        if (newTab) {
            this.tabs = [...this.tabs, newTab];
            return _key;
        }
        return '';
    };
    @action
    removeTab = (_key: string): string => {
        this.tabs = this.tabs.filter((i) => i !== undefined).filter((i) => i.key !== _key);
        if (this.tabs?.length === 0) {
            return '';
        } else {
            return this.tabs[this.tabs.length - 1].key;
        }
    };

    // 请求菜单列表
    @action
    querySystemMenuList = flow(function* (this: GlobalStore) {
        try {
            return yield authSphereRequest('apiSystemMenuList', {
                clientType: 'SINGER_PLUS_WEB',
            });
        } catch (error) {}
    });

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    init = () => {
        this.activeTabKey = this.getDefaultMenuKey();
        this.activeMenuKey = this.getDefaultMenuKey();
        this.curTabs = this.getDefaultTabs();
    };
}

export default new GlobalStore();
