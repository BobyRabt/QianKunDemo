import GlobalStore from '@/store/GlobalStore';
import { Menu, Tabs } from 'antd';
import { useCallback, useState } from 'react';
import styles from './index.less';

const mockMenu: [] = [
    {
        key: '1',
        label: '营销通',
        children: [
            {
                key: '102',
                label: '促销活动',
                children: [
                    {
                        key: 'promotion',
                        label: '组合搭赠',
                    },
                    {
                        key: 'salePromotion',
                        label: '限时特价',
                    },
                    {
                        key: 'fullGift',
                        label: '满赠',
                    },
                    {
                        key: 'fullReduction',
                        label: '满减',
                    },
                ],
            },
        ],
    },
    {
        key: '2',
        label: '进销存',
    },
    {
        key: '3',
        label: '总部报表',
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
];

const HeadquarterSaas = () => {
    const { tabs } = GlobalStore;
    // const [tabs, setTabs] = useState(getOpenTabsByResource());
    const [activeKey, setActiveKey] = useState('');

    const addTab = useCallback(
        (key: string, params?: any) => {
            const newTabKey = GlobalStore.addTab(key, params);
            if (newTabKey) {
                setActiveKey(newTabKey);
            }
        },
        [tabs, setActiveKey],
    );

    const handleClick = (item) => {
        const find = tabs.find((i) => i?.key === item?.key);
        if (find) {
            setActiveKey(find.key);
        } else {
            addTab(item.key);
        }
    };

    const remove = (targetKey) => {
        const targetIndex = tabs.findIndex((i) => i?.key === targetKey);
        const newPanes = tabs.filter((i) => i.key !== targetKey);
        if (newPanes.length && targetKey === activeKey) {
            const { key } =
                newPanes[targetIndex === newPanes.length ? targetIndex - 1 : targetIndex];
            setActiveKey(key);
        }
        // setTabItems(newPanes);
        GlobalStore.removeTab(targetKey as string);
    };

    const onEdit = (
        targetKey: React.MouseEvent | React.KeyboardEvent | string,
        action: 'add' | 'remove',
    ) => {
        if (action === 'add') {
            return;
        } else {
            remove(targetKey);
        }
    };

    const onTabChange = (key: string) => {
        setActiveKey(key);
        // if (GlobalStore.isTabWithMenu(key)) {
        //     setActiveMenuKey(key);
        // }
    };

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <Menu
                    onClick={handleClick}
                    style={{ width: 200 }}
                    className={styles.menus}
                    // defaultSelectedKeys={[activeMenuKey]}
                    // selectedKeys={[activeMenuKey]}
                    // defaultOpenKeys={['archive', 'analyse', 'target', 'market']}
                    mode='inline'
                    // inlineCollapsed={collapsed}
                    items={mockMenu}
                />

                <Tabs
                    className={styles.tabs}
                    hideAdd
                    onChange={onTabChange}
                    // defaultActiveKey='headOverview'
                    activeKey={activeKey}
                    type='editable-card'
                    onEdit={onEdit}
                    items={tabs}
                    // tabBarExtraContent={{
                    //     left: (
                    //         <div
                    //             className={styles.collapsedButton}
                    //             onClick={() => {
                    //                 setCollapsed(!collapsed);
                    //             }}
                    //         >
                    //             {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                    //         </div>
                    //     ),
                    // }}
                />
            </div>
        </div>
    );
};

export default HeadquarterSaas;
