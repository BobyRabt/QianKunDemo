// 运行时配置
import titleImg from '@/assets/img/tittle.png';
import { emit, listen, unlisten } from '@/utils/event';
import * as Storage from '@/utils/storage';
import { DownOutlined, ExclamationCircleFilled, UserOutlined } from '@ant-design/icons';
import { RunTimeLayoutConfig } from '@umijs/max';
<<<<<<< Updated upstream
import { Avatar, message, Modal, Popover } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { history, useModel } from 'umi';
import styles from './app.less';
import DropContent from './components/dropContent/index';
import './overrides-antd.less';
=======
import styles from './app.less';
import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal, message, Popover, Avatar } from 'antd';
import { UserOutlined, DownOutlined } from '@ant-design/icons';
>>>>>>> Stashed changes
import LoginStore from './pages/Login/store/LoginStore';
import UserInfoStore from './store/UserInfoStore';
const { confirm } = Modal;
<<<<<<< Updated upstream
=======
import { useModel } from "umi";
import DropContent from './components/dropContent/index';
import { observer } from 'mobx-react-lite';
>>>>>>> Stashed changes

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{ name: string; avatar: string }> {
    return {
        name: UserInfoStore.tenant?.name || '--',
        avatar:
            UserInfoStore.userInfo?.avatar ||
            'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    };
}

export const layout: RunTimeLayoutConfig = () => {
    const [pathName, setPathName] = useState<string>('');
    return {
        menu: {
            locale: false,
        },
        layout: 'top',
        fixedHeader: true,
        menuHeaderRender: () => {
            return <img style={{ width: 140, height: 25 }} src={titleImg}></img>;
        },
        onPageChange: (location) => {
            setPathName(location?.pathname || '');
        },
        contentStyle: {
            margin: 0,
            padding: 0,
            backgroundColor: '#ffffff',
        },
        footerRender: false,
        iconfontUrl: '//at.alicdn.com/t/c/font_4623872_hny225brcta.js',
        rightRender: () => {
<<<<<<< Updated upstream
            return (
                <Popover
                    className={styles.userInfo}
                    content={
                        <DropContent
                            isSinger={pathName?.includes('singer-pc')}
                            logout={() => {
                                confirm({
                                    title: '是否确认退出登录',
                                    icon: <ExclamationCircleFilled rev={undefined} />,
                                    content: '',
                                    centered: true,
                                    okText: '退出',
                                    cancelText: '取消',
                                    async onOk() {
                                        const { code } = await LoginStore.loginOut();
                                        if (code === 0) {
                                            emit('tokenTimeout');
                                            message.success('退出登陆成功！');
                                        } else {
                                            message.error('退出登陆失败，请重试！');
                                        }
                                    },
                                    onCancel() {},
                                });
                            }}
                        />
                    }
=======
            console.log(`## 顶部name=${UserInfoStore.tenant?.name}`);
            return (
                <Popover
                    className={styles.userInfo}
                    content={<DropContent logout={() => {
                        confirm({
                            title: '是否确认退出登录',
                            icon: <ExclamationCircleFilled rev={undefined} />,
                            content: '',
                            centered: true,
                            okText: '退出',
                            cancelText: '取消',
                            async onOk() {
                                const { code } = await LoginStore.loginOut();
                                if (code === 0) {
                                    emit('tokenTimeout');
                                    message.success('退出登陆成功！');
                                } else {
                                    message.error('退出登陆失败，请重试！');
                                }
                            },
                            onCancel() {},
                        });
                    }} />}
>>>>>>> Stashed changes
                    title=''
                    trigger='click'
                    placement='bottomRight'
                >
<<<<<<< Updated upstream
                    <Avatar
                        icon={<UserOutlined />}
                        src={UserInfoStore.userInfo?.avatar}
                        size={28}
                    />
                    <span style={{ marginLeft: 10, marginRight: 8, color: 'white' }}>
                        {UserInfoStore.tenant?.name || '--'}
                    </span>
=======
                    <Avatar icon={<UserOutlined />} src={UserInfoStore.userInfo?.avatar} size={28} />
                    <span style={{ marginLeft: 10, marginRight: 8, color: 'white' }}>{UserInfoStore.tenant?.name || '--'}</span>
>>>>>>> Stashed changes
                    <DownOutlined style={{ color: 'white' }} />
                </Popover>
            );
        },
    };
};

export const qiankun = {
    apps: [
        {
            name: 'singer-pc',
            entry: 'http://localhost:8002/singer-pc/',
            props: {
                type: 'starShip',
            },
        },
    ],
};

export const useQiankunStateForSlave = () => {
    const { refresh } = useModel('@@initialState');

    // 处理长token过期
    const handleTokenExpire = useCallback(() => {
        emit('tokenTimeout');
    }, []);

    const [globalState, setGlobalState] = useState<any>({
        authorization: '',
        refreshToken: '',
        tenant: null,
        userInfo: null,
        onTokenExpire: handleTokenExpire,
    });

    const handlerUserInfo = useCallback(() => {
        const tenantCache = Storage.load('tenant');
        const userInfoCache = Storage.load('userInfo');
        const authorization = Storage.load('authorization');
        const refreshToken = Storage.load('refreshToken');

        if (tenantCache && userInfoCache) {
            setGlobalState({
                authorization: authorization,
                refreshToken: refreshToken,
                tenant: JSON.parse(tenantCache),
                userInfo: JSON.parse(userInfoCache),
                onTokenExpire: handleTokenExpire,
            });

            UserInfoStore.setTenant(JSON.parse(tenantCache));
            UserInfoStore.setUserInfo(JSON.parse(userInfoCache));
            refresh();
        }
    }, []);

    useEffect(() => {
        listen('tokenTimeout', () => {
            Storage.remove('authorization');
            Storage.remove('refreshToken');
            Storage.remove('tenant');
            Storage.remove('userInfo');
            UserInfoStore.setUserInfo(null);
            UserInfoStore.setTenant(null);
            history.replace('/login');
        });
        handlerUserInfo();

        listen('updateUserInfo', handlerUserInfo);
        return () => {
            unlisten('updateUserInfo', handlerUserInfo);
        };
    }, []);

    return {
        globalState,
        setGlobalState,
    };
};
