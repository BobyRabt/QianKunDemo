import { IconFont } from '@/components';
import GlobalStore from '@/store/GlobalStore';
import UserInfoStore from '@/store/UserInfoStore';
import type { MenuProps } from 'antd';
import { Menu, Tabs } from 'antd';
import SubMenu from 'antd/es/menu/SubMenu';
import { observer } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import styles from './index.less';

type TargetKey = React.MouseEvent | React.KeyboardEvent | string;

const SubAppHome = () => {
    const [collapsed, setCollapsed] = useState<boolean>(false);

    const { userInfo } = UserInfoStore;

    const {
        activeTabKey,
        setActiveTabKey,
        tabs,
        activeMenuKey,
        setActiveMenuKey,
        curResourceKey,
        curTabs,
    } = GlobalStore;

    // 所有的Menu项
    const menuItems = GlobalStore.getMenuByResource();

    const openTab = (key: string, params?: any) => {
        const find = tabs.find((i) => i?.key === key);
        if (find) {
            GlobalStore.removeTab(key);
        }
        const newTabKey = GlobalStore.addTab(key, params);
        if (newTabKey) {
            setActiveTabKey(newTabKey);
        }
        if (GlobalStore.isTabWithMenu(key)) {
            setActiveMenuKey(key);
        }
    };

    const openFreeTab = (event: any) => {
        const { key, title, params } = event;
        const find = tabs.find((i) => i?.key === key);
        if (find) {
            setActiveTabKey(key);
        } else {
            const newTabKey = GlobalStore.addFreeTab(key, title, params || {});
            if (newTabKey) {
                setActiveTabKey(key);
            }
        }
    };

    const closeTab = (event: any) => {
        const { key } = event;
        const find = tabs.find((i) => i?.key === key);
        if (!find) {
            return;
        }
        const newTabKey = GlobalStore.removeTab(key);
        if (newTabKey) {
            setActiveTabKey(newTabKey);
            setActiveMenuKey(newTabKey);
        }
    };

    useEffect(() => {
        (window as any).openTab = openTab;
        (window as any).openFreeTab = openFreeTab;
        (window as any).closeTab = closeTab;
    }, []);

    useEffect(() => {
        if (userInfo) {
            GlobalStore.init();
        }
    }, [userInfo, curResourceKey]);

    useEffect(() => {
        if (tabs) {
            GlobalStore.getCurTabs();
        }
    }, [tabs]);

    const onMenuClick: MenuProps['onClick'] = (e) => {
        const find = tabs.find((i) => i?.key === e?.key);
        if (find) {
            setActiveTabKey(find.key);
        } else {
            const newTabKey = GlobalStore.addTab(e.key, {});
            if (newTabKey) {
                setActiveTabKey(newTabKey);
            }
        }
        setActiveMenuKey(e?.key);
    };

    const onTabChange = (key: string) => {
        setActiveTabKey(key);
        if (GlobalStore.isTabWithMenu(key)) {
            setActiveMenuKey(key);
        }
    };

    // 微应用多实例——销毁实例时恢复样式
    const recoverStyle = () => {
        let headHTML = document.getElementsByTagName('head')[0].innerHTML;
        headHTML += `<link rel="stylesheet" type="text/css" href="${MARKET_URL}marketCenter-async.css">
            <link rel="stylesheet" type="text/css" href="${MARKET_URL}layouts__index-async.css"></link>`;
        document.getElementsByTagName('head')[0].innerHTML = headHTML;
    };

    const onEdit = (targetKey: TargetKey, action: 'add' | 'remove') => {
        if (action === 'add') {
            // 暂时edit只会有remove，add是通过menu菜单触发的
        } else {
            const targetIndex = tabs.findIndex((i) => i?.key === targetKey);
            const newPanes = tabs.filter((i) => i?.key !== targetKey);
            if (newPanes.length && targetKey === activeTabKey) {
                const { key } =
                    newPanes[targetIndex === newPanes.length ? targetIndex - 1 : targetIndex];
                setActiveTabKey(key);
                if (GlobalStore.isTabWithMenu(key)) {
                    setActiveMenuKey(key);
                }
            }
            if (curResourceKey === 'headquarterSaas') {
                recoverStyle();
            }
            GlobalStore.removeTab(targetKey as string);
        }
    };

    const getMenuNodes = (menuList: any[]) => {
        return menuList.map((item) => {
            if (!item.children) {
                return (
                    <Menu.Item
                        key={item.key}
                        icon={<IconFont type={item.icon} />}
                        title={item.label}
                    >
                        {item.key === 'saas' ? (
                            <a
                                target='_blank'
                                rel='noreferrer'
                                href={`${SAAS_URL}/saas/auto-login`}
                            >
                                {item.label}
                            </a>
                        ) : (
                            item.label
                        )}
                    </Menu.Item>
                );
            } else {
                return (
                    <SubMenu key={item.key} icon={<IconFont type={item.icon} />} title={item.label}>
                        {getMenuNodes(item.children)}
                    </SubMenu>
                );
            }
        });
    };

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <Menu
                    onClick={onMenuClick}
                    // style={{ width: collapsed ? 50 : 200 }}
                    // inlineCollapsed={collapsed}
                    className={styles.menus}
                    defaultSelectedKeys={[activeMenuKey]}
                    selectedKeys={[activeMenuKey]}
                    mode='inline'
                >
                    {getMenuNodes(menuItems)}
                </Menu>

                <Tabs
                    className={styles.tabs}
                    hideAdd
                    onChange={onTabChange}
                    activeKey={activeTabKey}
                    type='editable-card'
                    onEdit={onEdit}
                    items={curTabs}
                />
            </div>
        </div>
    );
};

export default observer(SubAppHome);
