// 运行时配置
import titleImg from '@/assets/img/tittle.png';
import { emit, listen, unlisten } from '@/utils/event';
import * as Session from '@/utils/session';
import * as Storage from '@/utils/storage';
import { DownOutlined, ExclamationCircleFilled, UserOutlined } from '@ant-design/icons';
import { RunTimeLayoutConfig } from '@umijs/max';

import { authSphereRequest } from '@/utils/request';
import { Avatar, message, Modal, Popover } from 'antd';
import Cookies from 'js-cookies';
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
import GlobalStore from './store/GlobalStore';
import UserInfoStore from './store/UserInfoStore';

// 前后端资源映射
enum ResourceType {
    hq_operations_platform_connect = 'enterprise',
    hq_operations_platform_erp = 'headquarterSaas',
    hq_operations_platform_mms = 'market-center',
    hq_operations_platform_report = 'singer-pc',
    hq_operations_platform_singer = 'singer-pc',
}

enum SingerType {
    hq_operations_platform_report = 'SecWholesaler',
    hq_operations_platform_singer = 'SubComp',
}

const SingerArr = ['hq_operations_platform_report', 'hq_operations_platform_singer'];

// 导出qiankun对象（只包含子应用配置）
export const qiankun = {
    apps: [
        {
            name: 'singer-pc',
            entry: `${BASE_URL}/singer-pc/`,
            // entry: 'http://10.10.42.71:8002/singer-pc/',
        },
        {
            name: 'market-center',
            entry: MARKET_URL,
            // entry: 'http://10.10.42.71:9000/market-center/',
            credentials: true,
        },
    ],
    // excludeAssetFilter: (assetUrl) => {
    //     const wihiteWords = ['css'];
    //     if (wihiteWords.includes(assetUrl)) {
    //         return true;
    //     }
    //     return wihiteWords.some((w) => {
    //         return assetUrl.includes(w);
    //     });
    // },
};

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

// 获取营销通环境
const queryMarketEnv = async () => {
    const { code, data } = await LoginStore.querySaasMarketEnv();
    // if (code === 0 && data) {
    //pre及生产环境才拼接环境参数
    // if (data === 'stable' || data === 'canary') {
    // 获取营销通的index
    // const marketIndex = qiankun.apps.findIndex((item) => item.name === 'market-center');
    // if (marketIndex) {
    //     //修改营销通entry
    //     qiankun.apps[
    //         marketIndex
    //     ].entry = `${qiankun.apps[marketIndex].entry}index.html`;
    // }
    // }
    // }
    Cookies.setItem('env', data ?? 'stable');
};

// 获取总部运营中心的资源列表
const queryResourceList = async (defaultMenuData: any[]) => {
    //默认展示首页、企业互联
    let defaultMenu = cloneDeep(defaultMenuData).slice(0, 2);

    //拼接后端返回用户已开通的应用资源
    const { code, data } = await LoginStore.queryResourceList();
    if (code === 0 && data) {
        data.forEach((item: { resourceName: string }) => {
            if (item.resourceName in ResourceType) {
                let key = ResourceType[item.resourceName as keyof typeof ResourceType];
                const menuObj = defaultMenuData.find((menu) => menu?.key === key);
                defaultMenu.push(menuObj);
                if (SingerArr.includes(item.resourceName)) {
                    emit(
                        'updateResource',
                        SingerType[item.resourceName as keyof typeof SingerType],
                    );
                }
                if (item.resourceName === 'hq_operations_platform_mms') {
                    // 有营销通资源时获取营销通环境
                    queryMarketEnv();
                }
            }
        });
        Storage.save('sourceList', JSON.stringify(data));
    }

    //拼接系统设置的菜单
    // defaultMenu.push(defaultMenuData[defaultMenuData.length - 1]);
    return defaultMenu;
};

export const layout: RunTimeLayoutConfig = () => {
    const [pathName, setPathName] = useState<string>('');
    const [modal, contextHolder] = Modal.useModal();

    const getSelectedKeyByPath = (pathName: string) => {
        const key = pathName.replace(/^\/|\/$/g, '');
        //舟易内部修改了路由，因此单独处理
        if (key === 'singer-pc/home') {
            return 'singer-pc';
        }
        return key;
    };

    return {
        menu: {
            locale: false,
            params: {
                userInfo: UserInfoStore.userInfo,
            },
            request: async (params, defaultMenuData) => {
                // 默认路由为首页
                const defaultMenu = queryResourceList(defaultMenuData);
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
            return <Link to={menuItemProps.path || ''}>{defaultDom}</Link>;
        },
        menuHeaderRender: () => {
            return <img style={{ width: 140, height: 25 }} src={titleImg}></img>;
        },
        onPageChange: (location) => {
            if (location?.pathname) {
                const resourceKey = getSelectedKeyByPath(location?.pathname);
                if (resourceKey) {
                    GlobalStore.setCurResourceKey(resourceKey);
                }
            }
            setPathName(location?.pathname || '');
        },
        contentStyle: {
            margin: 0,
            padding: 0,
            backgroundColor: '#ffffff',
        },
        selectedKeys: [getSelectedKeyByPath(pathName)],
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
                            ? `${UserInfoStore.userInfo?.realName}(${UserInfoStore.tenant?.name})`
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

export const useQiankunStateForSlave = () => {
    const { refresh } = useModel('@@initialState');

    // 处理子应用页面跳转
    const openSubTab = (key: string, title?: string, params?: any) => {
        const curKey = key.replace(/^\/|\/$/g, '');
        (window as any)?.openTab(curKey, params);
    };

    // 处理长token过期
    const handleTokenExpire = useCallback(() => {
        emit('tokenTimeout');
    }, []);

    // 处理短token过期
    const handleShortTokenExpire = useCallback(async () => {
        const oldRefreshToken = Storage.load('refreshToken');

        // @ts-ignore
        const { code, data } = await authSphereRequest(
            'refreshAccessToken',
            { clientType: 'SINGER_PLUS_WEB', refreshToken: oldRefreshToken },
            { 'Content-Type': 'application/json' },
        );

        if (code === 0 && data) {
            const { accessToken, refreshToken } = data;
            Storage.save('authorization', accessToken);
            Storage.save('refreshToken', refreshToken);

            return [accessToken, refreshToken];
        } else {
            return undefined;
        }
    }, []);

    const [globalState, setGlobalState] = useState<any>({
        authorization: '',
        refreshToken: '',
        tenant: null,
        userInfo: null,
        onTokenExpire: handleTokenExpire,
        onShortTokenExpire: handleShortTokenExpire,
        openSubTab: openSubTab,
        singerPlusVersion: null,
        host: SAAS_URL,
    });

    const handlerUserInfo = useCallback((singerPlusVersion: any) => {
        const tenantCache = Storage.load('tenant');
        const userInfoCache = Storage.load('userInfo');
        const authorization = Storage.load('authorization');
        const refreshToken = Storage.load('refreshToken');

        if (tenantCache && userInfoCache) {
            Session.save('isStarShip', '1');
            setGlobalState(
                Object.assign(
                    {},
                    {
                        authorization: authorization,
                        refreshToken: refreshToken,
                        tenant: JSON.parse(tenantCache),
                        userInfo: JSON.parse(userInfoCache),
                        onTokenExpire: handleTokenExpire,
                        onShortTokenExpire: handleShortTokenExpire,
                        singerPlusVersion: singerPlusVersion,
                        openSubTab: openSubTab,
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
