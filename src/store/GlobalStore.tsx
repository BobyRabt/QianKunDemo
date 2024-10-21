import { IconFont } from '@/components';
import type { MenuProps } from 'antd';
import { action, makeAutoObservable } from 'mobx';
import UserInfoStore from './UserInfoStore';

type MenuItem = Required<MenuProps>['items'][number];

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
    menuItems: MenuProps['items'] = [
        getItem('下游企业', '', <IconFont type='icon-kehuguanxi' />),
        getItem('商品管理', '', <IconFont type='icon-kehuguanxi' />),
        getItem('渠道管理', '', <IconFont type='icon-kehuguanxi' />),
    ];

    // 根据登录应用类型，返回左右Menu菜单
    getMenuItems = () => {
        // if (!UserInfoStore.userInfo) {
        //     return [];
        // }
        return this.menuItems;
    };

    // 获取默认菜单项
    getDefaultMenuKey = () => {
        if (!UserInfoStore.userInfo) {
            return '';
        }
        if (UserInfoStore.userInfo?.appType === 'SINGER_PLUS_WEB') {
            return 'BranchArchive';
        } else {
            return 'DashBoard';
        }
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

    // 当前已打开的Tab列表
    tabs: Tab[] = [];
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
        this.tabs = this.tabs.filter((i) => i.key !== _key);
        return this.tabs[this.tabs.length - 1].key;
    };

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    init = () => {
        this.activeTabKey = this.getDefaultMenuKey();
        this.activeMenuKey = this.getDefaultMenuKey();
        this.tabs = [this.buildTab(this.getDefaultMenuKey(), {})!!];
    };
}

export default new GlobalStore();
