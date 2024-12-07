import { IconFont } from '@/components';
import GlobalStore from '@/store/GlobalStore';
import UserInfoStore from '@/store/UserInfoStore';
import { emit, listen, unlisten } from '@/utils/event';
import type { MenuProps } from 'antd';
import { Menu, Tabs } from 'antd';
import SubMenu from 'antd/es/menu/SubMenu';
import { observer } from 'mobx-react-lite';
import { useCallback, useEffect, useMemo, useState } from 'react';
// import { useSearchParams } from 'react-router-dom';
import styles from './index.less';

type TargetKey = React.MouseEvent | React.KeyboardEvent | string;

const Enterprise = () => {
    const [collapsed, setCollapsed] = useState<boolean>(false);

    // const [_, setSearchParams] = useSearchParams();

    const { userInfo } = UserInfoStore;

    // 打开首页时会默认打开一个tab，默认是标签tab（label）
    const tab = GlobalStore.getDefaultMenuKey();

    const { activeTabKey, setActiveTabKey, tabs, activeMenuKey, setActiveMenuKey } = GlobalStore;

    // 所有的Menu项
    const menuItems = useMemo(() => {
        return GlobalStore.getMenuItems();
    }, []);

    useEffect(() => {
        // setSearchParams({ tab });

        // @ts-ignore
        window.openTab = openTab;
        // @ts-ignore
        window.openFreeTab = openFreeTab;
        // @ts-ignore
        window.closeTab = closeTab;
    }, []);

    useEffect(() => {
        if (userInfo) {
            GlobalStore.init();
        }
    }, [userInfo]);

    const onTabChange = (key: string) => {
        // setSearchParams({ tab: key });
        setActiveTabKey(key);
        if (GlobalStore.isTabWithMenu(key)) {
            setActiveMenuKey(key);
        }
    };

    const addTab = useCallback(
        (key: string, params: any) => {
            const newTabKey = GlobalStore.addTab(key, params);
            if (newTabKey) {
                setActiveTabKey(newTabKey);
            }
        },
        [tabs, setActiveTabKey],
    );

    const openTab = (key: string, params?: object) => {
        emit('openTab', { key, params });
    };

    const messageOpenTab = useCallback(
        (event: any) => {
            const { key, params } = event;
            // setSearchParams({ tab: key });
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
        },
        [tabs, setActiveTabKey, addTab, setActiveMenuKey],
    );

    const openFreeTab = (key: string, title: string, params?: object) => {
        emit('openFreeTab', { key, title, params });
    };

    const messageOpenFreeTab = useCallback(
        (event: any) => {
            const { key, title, params } = event;
            // setSearchParams({ tab: key });

            const find = tabs.find((i) => i?.key === key);
            if (find) {
                setActiveTabKey(key);
            } else {
                const newTabKey = GlobalStore.addFreeTab(key, title, params || {});
                if (newTabKey) {
                    setActiveTabKey(key);
                }
            }
        },
        [tabs, setActiveTabKey, addTab, setActiveMenuKey],
    );

    const closeTab = (key: string) => {
        emit('closeTab', { key });
    };

    const messageCloseTab = useCallback(
        (event: any) => {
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
        },
        [tabs, setActiveTabKey, setActiveMenuKey],
    );

    useEffect(() => {
        listen('openTab', messageOpenTab);
        listen('openFreeTab', messageOpenFreeTab);
        listen('closeTab', messageCloseTab);
        return () => {
            unlisten('openTab', messageOpenTab);
            unlisten('openFreeTab', messageOpenFreeTab);
            unlisten('closeTab', messageCloseTab);
        };
    }, [messageOpenTab, messageCloseTab]);

    const onMenuClick: MenuProps['onClick'] = (e) => {
        // setSearchParams({ tab: e.key });
        const find = tabs.find((i) => i?.key === e?.key);
        if (find) {
            setActiveTabKey(find.key);
        } else {
            addTab(e.key, {});
        }
        setActiveMenuKey(e?.key);
    };

    const remove = (targetKey: TargetKey) => {
        const targetIndex = tabs.findIndex((i) => i?.key === targetKey);
        const newPanes = tabs.filter((i) => i.key !== targetKey);
        if (newPanes.length && targetKey === activeTabKey) {
            const { key } =
                newPanes[targetIndex === newPanes.length ? targetIndex - 1 : targetIndex];
            setActiveTabKey(key);
        }
        // setTabItems(newPanes);
        GlobalStore.removeTab(targetKey as string);
    };

    const onEdit = (targetKey: TargetKey, action: 'add' | 'remove') => {
        if (action === 'add') {
            // 暂时edit只会有remove，add是通过menu菜单触发的
        } else {
            remove(targetKey);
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
                    style={{ width: collapsed ? 50 : 200 }}
                    className={styles.menus}
                    defaultSelectedKeys={[activeMenuKey]}
                    selectedKeys={[activeMenuKey]}
                    defaultOpenKeys={['archive', 'analyse', 'target', 'market']}
                    mode='inline'
                    inlineCollapsed={collapsed}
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
                    items={tabs}
                />
            </div>
        </div>
    );
};

export default observer(Enterprise);
