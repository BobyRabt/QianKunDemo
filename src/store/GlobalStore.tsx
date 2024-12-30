import { allTabs } from '@/constants/tabs';
import { authSphereRequest } from '@/utils/request';
import { MicroAppWithMemoHistory } from '@umijs/max';
import type { MenuProps } from 'antd';
import { ItemType } from 'antd/es/menu/interface';
import { cloneDeep } from 'lodash';
import { action, flow, makeAutoObservable } from 'mobx';
import UserInfoStore from './UserInfoStore';

enum defaultMenuKey {
    'home' = '',
    'enterprise' = 'DownstreamEnterprise',
    'headquarterSaas' = 'hiddenTab',
    'market-center' = '',
    'singer-pc' = '',
    'systemSetting' = 'RoleAuthority',
}

enum MenuCode {
    // 'home' = '1001',
    'enterprise' = '100000001',
    'headquarterSaas' = '100000006',
    'singer-pc' = '100000021',
    'systemSetting' = '100000036',
}

class GlobalStore {
    curMenuKey: MenuKey = 'enterprise'; //根据资源类型切换对应的menu
    curTabs: Tab[] = []; // 当前已打开的Tab列表(根据资源列表区分)
    tabs: Tab[] = []; // 当前已打开的Tab列表
    menuItems: MenuProps['items'] = [];
    activeKeyforSaas: number = 1; // 营销通tab自增参数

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
            // 营销通的第一个子应用实例为占位符，用来控制第一个实例不被销毁
            // if (this.curMenuKey === 'headquarterSaas') {
            //     const firstTab = this.buildTab('marketCenter/promotion/list');
            //     if (firstTab) {
            //         this.tabs.push(firstTab);
            //         filterTabs.push(firstTab);
            //         this.activeTabKey = 'marketCenter/promotion/list';
            //         this.activeMenuKey = 'marketCenter/promotion/list';
            //     }
            //     console.log('filterTabs', firstTab);
            // }
        } else {
            this.activeTabKey = filterTabs[filterTabs.length - 1].key;
            this.activeMenuKey = filterTabs[filterTabs.length - 1].key;
        }
        return filterTabs;
    };

    // tabs更新时过滤当前资源对应的tab
    getCurTabs = () => {
        this.curTabs = this.tabs.filter((i: any) => i?.menuKey === this.curMenuKey);
    };

    // 获取默认菜单项
    getDefaultMenuKey = () => {
        if (!UserInfoStore.userInfo) {
            return '';
        }
        //根据资源类型区分默认菜单项
        // const menus = this.menuItems?.filter((i: any) => i?.code === MenuCode[this.curMenuKey]);
        // if (menus && menus.length > 0) {
        //     const subMenus = menus[0]?.children;
        //     if (subMenus && subMenus.length > 0) {
        //         const curMenuData = JSON.parse(subMenus[0].extData);
        //         const curMenuKey = curMenuData.key || '';
        //         return curMenuKey;
        //     }
        // }
        return '';
    };
    @action
    getMenuByResource = () => {
        const curMenuCode = MenuCode[this.curMenuKey];
        const curMenu = this.menuItems?.filter((i: any) => i?.code === curMenuCode);
        if (curMenu && curMenu.length > 0) {
            const menuItems = curMenu[0]?.children || [];
            return menuItems;
        }
        return [];
    };

    // 目前有一部分Tab是下钻页面，不在左侧的Menu菜单中
    isTabWithMenu = (tabKey: string): boolean => {
        const find = this.findMenuByKey(this.getMenuByResource(), tabKey);
        return !!find;
    };

    // 判断Tab是否在Menu菜单中
    findMenuByKey = (menus: MenuProps['items'], curKey: string) => {
        let find = null;
        let fn = function (menus: any[] | undefined) {
            if (Array.isArray(menus)) {
                // 判断是否是数组
                for (let i = 0; i < menus.length; i++) {
                    const item = menus[i];
                    const extData = JSON.parse(item.extData);
                    const { key: menuKey } = extData;
                    if (menuKey === curKey) {
                        find = item;
                        break;
                    } else if (item.children) {
                        fn(item.children);
                    }
                }
            }
        };
        fn(menus);
        return find;
    };

    // 构建一个固定的Tab项
    @action
    buildTab = (key: string, params?: any) => {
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
                        settings={{
                            fetch(url, ...args) {
                                // 给指定的微应用 entry 开启跨域请求
                                if (url.includes('market-center')) {
                                    return window.fetch(url, {
                                        ...args,
                                        mode: 'cors',
                                        credentials: 'include',
                                    });
                                }
                                return window.fetch(url, ...args);
                            },
                        }}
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
    setTab = (tabs: Tab[]) => {
        this.tabs = tabs;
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
