import GlobalStore from '@/store/GlobalStore';
import { Menu, Tabs } from 'antd';
import styles from './index.less';

const mockMenu: MenuItem[] = [
    {
        key: '1',
        label: '用户管理',
        children: [
            {
                key: '102',
                label: '员工列表',
                path: '',
            },
        ],
    },
];
const SystemSetting = () => {
    const { tabs } = GlobalStore;

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <Menu
                    // onClick={handleClick}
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
                    // onChange={onTabChange}
                    // type='editable-card'
                    // onEdit={onEdit}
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

export default SystemSetting;
