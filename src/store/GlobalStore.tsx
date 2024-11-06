import { IconFont } from '@/components';
import { allTabs } from '@/constants/tabs';
import type { MenuProps } from 'antd';
import { cloneDeep } from 'lodash';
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
        getItem('下游企业', 'DownstreamEnterprise', <IconFont type='icon-qiye1' />),
        getItem('商品管理', 'GoodsManagement', <IconFont type='icon-shangpin' />),
        getItem('渠道管理', 'ChannelManagement', <IconFont type='icon-qudao' />),
    ];

    menuItemsSinger: MenuProps['items'] = [
        getItem('下游企业', 'DownstreamEnterprise', <IconFont type='icon-qiye1' />),
        getItem('渠道管理', 'ChannelManagement', <IconFont type='icon-qudao' />),
    ];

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
        return 'DownstreamEnterprise';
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
    buildTab = (key: string, params: any) => {
        const find = allTabs.find((i) => i?.key === key);
        if (find) {
            const clone = cloneDeep(find);
            clone.children = <find.component {...params} />;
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
            clone.children = <clone.component {...params} />;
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
        if (this.tabs?.length === 0) {
            return '';
        } else {
            return this.tabs[this.tabs.length - 1].key;
        }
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
