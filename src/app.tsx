// 运行时配置
import titleImg from '@/assets/img/tittle.png';
import { emit, listen, unlisten } from '@/utils/event';
import * as Storage from '@/utils/storage';
import { DownOutlined, ExclamationCircleFilled, UserOutlined } from '@ant-design/icons';
import { RunTimeLayoutConfig } from '@umijs/max';

import { Avatar, message, Modal, Popover } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { history, Link, useModel } from 'umi';
import styles from './app.less';
import DropContent from './components/dropContent/index';
import './overrides-antd.less';

import user_avatar from '@/assets/img/user_avatar.png';
import { legacyLogicalPropertiesTransformer, StyleProvider } from '@ant-design/cssinjs';
import { cloneDeep } from 'lodash';
import React from 'react';
import LoginStore from './pages/Login/store/LoginStore';
import UserInfoStore from './store/UserInfoStore';

import { loadMicroApp, registerMicroApps } from 'qiankun';

// 前后端资源映射
enum ResourceType {
    hq_operations_platform_connect = 'enterprise',
    hq_operations_platform_erp = 'saas',
    hq_operations_platform_mms = 'market-center',
    hq_operations_platform_report = 'singer-pc/home',
    hq_operations_platform_singer = 'singer-pc/home',
}

enum SingerType {
    hq_operations_platform_report = 'SecWholesaler',
    hq_operations_platform_singer = 'SubComp',
}

const SingerArr = ['hq_operations_platform_report', 'hq_operations_platform_singer'];

//营销通灰度环境变量
// let SAAS_ENV = 'stable';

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

// registerMicroApps([
//     {
//         name: 'singer-pc',
//         entry: `${BASE_URL}/singer-pc/`,
//         props: {
//             type: 'starShip',
//         },
//         activeRule: '/singer-pc',
//         container: '#root',
//     },
//     {
//         name: 'saas-market',
//         entry: `${SAAS_URL}/market-center/`,
//         activeRule: '/saas-market',
//         container: '#root',
//     },
// ]);

export const layout: RunTimeLayoutConfig = () => {
    const [pathName, setPathName] = useState<string>('');
    const [modal, contextHolder] = Modal.useModal();

    const getSelectedKeyByPath = (pathName: string) => {
        const key = pathName.replace(/^\/|\/$/g, '');
        return [key];
    };

    return {
        menu: {
            locale: false,
            params: {
                userInfo: UserInfoStore.userInfo,
            },
            request: async (params, defaultMenuData) => {
                // 默认路由为首页
                let defaultMenu = cloneDeep(defaultMenuData).slice(0, 2);
                const { code, data } = await LoginStore.queryResourceList();
                if (code === 0 && data) {
                    data.forEach((item: { resourceName: string }) => {
                        let key = ResourceType[item.resourceName];
                        const menuObj = defaultMenuData.find((menu) => menu?.key === key);
                        defaultMenu.push(menuObj);
                        if (SingerArr.includes(item.resourceName)) {
                            emit('updateResource', SingerType[item.resourceName]);
                        }
                    });
                    Storage.save('sourceList', JSON.stringify(data));
                }
                // const { code, data } = await LoginStore.querySaasMarketEnv();
                // if (code === 0 && data) {
                //     console.log("11111111")
                //     SAAS_ENV = 'canary';
                // }
                return defaultMenu;
            },
        },
        layout: 'top',
        fixedHeader: true,
        menuItemRender: (menuItemProps, defaultDom) => {
            if (menuItemProps.name === '云管家') {
                return (
                    <a
                        onClick={async () => {
                            // @ts-ignore
                            const { code, data } = await LoginStore.saasAutoLogin();
                            if (code === 0 && data) {
                                const { ticket, tenantType, tenantId } = data;
                                window.open(
                                    menuItemProps.path +
                                        `?tenantType=${tenantType}&tenantId=${tenantId}&ticket=${ticket}`,
                                );
                            }
                        }}
                    >
                        {defaultDom}
                    </a>
                );
            }
            else if (menuItemProps.name === '营销通') {
                return (
                    <a
                        onClick={async () => {
                            // TODO 请求接口，获取跳转参数
                            window.location.href = `${ window.location.origin}/#/market-center?env=prd`;
                        }}
                    >
                        {defaultDom}
                    </a>
                );
            }
            return <Link to={menuItemProps.path || ''}>{defaultDom}</Link>;
        },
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
        selectedKeys: getSelectedKeyByPath(pathName),
        footerRender: false,
        iconfontUrl: '//at.alicdn.com/t/c/font_4623872_hny225brcta.js',
        rightRender: () => {
            return (
                <Popover
                    className={styles.userInfo}
                    content={
                        <DropContent
                            isSinger={pathName?.includes('singer-pc')}
                            logout={() => {
                                modal.confirm({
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
                    title=''
                    trigger='click'
                    placement='bottomRight'
                >
                    <Avatar
                        icon={<UserOutlined />}
                        src={UserInfoStore.userInfo?.avatar || user_avatar}
                        size={28}
                    />
                    <span style={{ marginLeft: 10, marginRight: 8, color: 'white' }}>
                        {UserInfoStore.tenant?.name
                            ? `(${UserInfoStore.userInfo?.realName})${UserInfoStore.tenant?.name}`
                            : '--'}
                    </span>
                    <DownOutlined style={{ color: 'white' }} />
                    {contextHolder}
                </Popover>
            );
        },
    };
};

export function rootContainer(container: React.ReactElement) {
    return React.createElement(
        StyleProvider,
        {
            hashPriority: 'high',
            transformers: [legacyLogicalPropertiesTransformer],
        },
        container,
    );
}

export const qiankun = {
    apps: [
        {
            name: 'singer-pc',
            entry: `${BASE_URL}/singer-pc/`,
            // entry: 'http://localhost:8002/singer-pc/',
            props: {
                type: 'starShip',
            },
            // prefetch: false,
            // credentials: true,
        },
        {
            name: 'saas-market',
            // entry: 'http://10.10.41.157:8000/market-center/',
            entry: MARET_URL,
            // entry: `${SAAS_URL}/market-center/index.html?env=${SAAS_ENV}`,
            // prefetch: false,
            // credentials: true,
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
        singerPlusVersion: null,
        host: SAAS_URL,
    });

    const handlerUserInfo = useCallback((singerPlusVersion: any) => {
        const tenantCache = Storage.load('tenant');
        const userInfoCache = Storage.load('userInfo');
        const authorization = Storage.load('authorization');
        const refreshToken = Storage.load('refreshToken');

        if (tenantCache && userInfoCache) {
            setGlobalState(
                Object.assign(
                    {},
                    {
                        authorization: authorization,
                        refreshToken: refreshToken,
                        tenant: JSON.parse(tenantCache),
                        userInfo: JSON.parse(userInfoCache),
                        onTokenExpire: handleTokenExpire,
                        singerPlusVersion: singerPlusVersion,
                        host: SAAS_URL,
                    },
                ),
            );
            UserInfoStore.setTenant(JSON.parse(tenantCache));
            UserInfoStore.setUserInfo(JSON.parse(userInfoCache));
            UserInfoStore.setSingerVersion(singerPlusVersion);
            refresh();
        }
    }, []);

    useEffect(() => {
        listen('tokenTimeout', () => {
            Storage.remove('authorization');
            Storage.remove('refreshToken');
            Storage.remove('tenant');
            Storage.remove('userInfo');
            Storage.remove('sourceList');
            UserInfoStore.setUserInfo(null);
            UserInfoStore.setTenant(null);
            UserInfoStore.setSingerVersion(null);
            history.replace('/login');
        });
        handlerUserInfo('');

        listen('updateUserInfo', handlerUserInfo);
        listen('updateResource', (singerPlusVersion: any) => {
            handlerUserInfo(singerPlusVersion);
        });
        return () => {
            unlisten('updateUserInfo', handlerUserInfo);
            unlisten('updateResource', (singerPlusVersion: any) => {
                handlerUserInfo(singerPlusVersion);
            });
        };
    }, []);

    return {
        globalState,
        setGlobalState,
    };
};
