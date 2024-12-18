// 运行时配置
import titleImg from '@/assets/img/tittle.png';
import { emit, listen, unlisten } from '@/utils/event';
import * as Session from '@/utils/session';
import * as Storage from '@/utils/storage';
import { DownOutlined, ExclamationCircleFilled, UserOutlined } from '@ant-design/icons';
import { RunTimeLayoutConfig } from '@umijs/max';
import { start } from 'qiankun';

import { authSphereRequest } from '@/utils/request';
import { Avatar, message, Modal, Popover } from 'antd';
import { useCallback, useEffect, useState } from 'react';
import { history, Link, useModel } from 'umi';
import styles from './app.less';
import DropContent from './components/dropContent/index';
import './overrides-antd.less';

import user_avatar from '@/assets/img/user_avatar.png';
import { legacyLogicalPropertiesTransformer, StyleProvider } from '@ant-design/cssinjs';
import React from 'react';
import LoginStore from './pages/Login/store/LoginStore';
import GlobalStore from './store/GlobalStore';
import UserInfoStore from './store/UserInfoStore';

start({
    fetch: (url, options = {}) => {
        // 给指定的微应用 entry 开启跨域请求
        if ((url as string).includes('market-center')) {
            return window.fetch(url, {
                ...options,
                mode: 'cors',
                credentials: 'include',
            });
        }
        return window.fetch(url, { ...options });
    },
});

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
            props: {
                fetch: (url, options = {}) => {
                    return window.fetch(url, {
                        ...options,
                        mode: 'cors',
                        credentials: 'include', // 设置为 include 或其他选项
                    });
                },
            },
        },
    ],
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
    if (code === 0 && data) {
        // pre及生产环境才拼接环境参数
        if (data === 'stable' || data === 'canary') {
            // 获取营销通的index
            const marketIndex = qiankun.apps.findIndex((item) => item.name === 'market-center');
            if (marketIndex) {
                //修改营销通entry
                qiankun.apps[
                    marketIndex
                ].entry = `${qiankun.apps[marketIndex].entry}index.html?env=${data}`;
            }
        }
    }
    // Cookies.setItem('env', data ?? 'stable');
};

// 获取总部运营中心的资源列表
const queryMenuList = async (defaultMenuData: any[]) => {
    let defaultMenu: any[] = [];
    // const code = 0;
    // const data = [
    //     {
    //         id: 1,
    //         systemType: 'SINGER_PLUS',
    //         clientType: 'SINGER_PLUS_WEB',
    //         type: 'MENU',
    //         code: '1001',
    //         name: '首页',
    //         shortName: '首页',
    //         level: 1,
    //         chose: true,
    //         parentId: null,
    //         extData: '{}',
    //         children: null,
    //     },
    //     {
    //         id: 7,
    //         systemType: 'SINGER_PLUS',
    //         clientType: 'SINGER_PLUS_WEB',
    //         type: 'MENU',
    //         code: '1003',
    //         name: '总部云管家',
    //         shortName: '总部云管家',
    //         level: 1,
    //         chose: true,
    //         parentId: null,
    //         extData: '{}',
    //         children: [
    //             {
    //                 id: 17,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10030002',
    //                 name: '进销存',
    //                 shortName: '进销存',
    //                 level: 2,
    //                 chose: true,
    //                 parentId: 7,
    //                 extData:
    //                     '{"key":"saas","label":"进销存","icon":"icon-jinxiaocun","resourceKey":"headquarterSaas"}',
    //                 children: null,
    //             },
    //             {
    //                 id: 18,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10030003',
    //                 name: '总部报表',
    //                 shortName: '总部报表',
    //                 level: 2,
    //                 chose: false,
    //                 parentId: 7,
    //                 extData:
    //                     '{"key":"headquarterReport","label":"总部报表","icon":"icon-zongbubaobiao","resourceKey":"headquarterSaas"}',
    //                 children: [
    //                     {
    //                         id: 19,
    //                         systemType: 'SINGER_PLUS',
    //                         clientType: 'SINGER_PLUS_WEB',
    //                         type: 'MENU',
    //                         code: '100300030001',
    //                         name: '促销执行分析',
    //                         shortName: '促销执行分析',
    //                         level: 3,
    //                         chose: true,
    //                         parentId: 18,
    //                         extData: '{"key":"PromotionExecutionAnalyse","label":"促销执行分析"}',
    //                         children: null,
    //                     },
    //                 ],
    //             },
    //             {
    //                 id: 8,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10030001',
    //                 name: '营销通',
    //                 shortName: '营销通',
    //                 level: 2,
    //                 chose: false,
    //                 parentId: 7,
    //                 extData:
    //                     '{"key":"markertCenter","label":"营销通","icon":"icon-yingxiaotong","resourceKey":"headquarterSaas"}',
    //                 children: [
    //                     {
    //                         id: 9,
    //                         systemType: 'SINGER_PLUS',
    //                         clientType: 'SINGER_PLUS_WEB',
    //                         type: 'MENU',
    //                         code: '100300010001',
    //                         name: '促销活动',
    //                         shortName: '促销活动',
    //                         level: 3,
    //                         chose: false,
    //                         parentId: 8,
    //                         extData: '{"key":"promotions","label":"促销活动"}',
    //                         children: [
    //                             {
    //                                 id: 11,
    //                                 systemType: 'SINGER_PLUS',
    //                                 clientType: 'SINGER_PLUS_WEB',
    //                                 type: 'MENU',
    //                                 code: '1003000100010002',
    //                                 name: '限时特价',
    //                                 shortName: '限时特价',
    //                                 level: 4,
    //                                 chose: true,
    //                                 parentId: 9,
    //                                 extData:
    //                                     '{"key":"marketCenter/salePromotion/list","label":"限时特价"}',
    //                                 children: null,
    //                             },
    //                         ],
    //                     },
    //                 ],
    //             },
    //         ],
    //     },
    //     {
    //         id: 2,
    //         systemType: 'SINGER_PLUS',
    //         clientType: 'SINGER_PLUS_WEB',
    //         type: 'MENU',
    //         code: '1002',
    //         name: '企业互联',
    //         shortName: '企业互联',
    //         level: 1,
    //         chose: false,
    //         parentId: null,
    //         extData: '{}',
    //         children: [
    //             {
    //                 id: 3,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10010001',
    //                 name: '下游企业',
    //                 shortName: '下游企业',
    //                 level: 2,
    //                 chose: true,
    //                 parentId: 2,
    //                 extData:
    //                     '{"key":"DownstreamEnterprise","label":"下游企业","icon":"icon-qiye1","resourceKey":"enterprise"}',
    //                 children: null,
    //             },
    //             {
    //                 id: 4,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10010002',
    //                 name: '商品管理',
    //                 shortName: '商品管理',
    //                 level: 2,
    //                 chose: true,
    //                 parentId: 2,
    //                 extData:
    //                     '{"key":"GoodsManagement","label":"商品管理","icon":"icon-shangpin","resourceKey":"enterprise"}',
    //                 children: null,
    //             },
    //             {
    //                 id: 5,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10010003',
    //                 name: '渠道管理',
    //                 shortName: '渠道管理',
    //                 level: 2,
    //                 chose: true,
    //                 parentId: 2,
    //                 extData:
    //                     '{"key":"ChannelManagement","label":"渠道管理","icon":"icon-qudao","resourceKey":"enterprise"}',
    //                 children: null,
    //             },
    //         ],
    //     },
    //     {
    //         id: 22,
    //         systemType: 'SINGER_PLUS',
    //         clientType: 'SINGER_PLUS_WEB',
    //         type: 'MENU',
    //         code: '1004',
    //         name: '总部舟易',
    //         shortName: '总部舟易',
    //         level: 1,
    //         chose: true,
    //         parentId: null,
    //         extData: '{}',
    //         children: null,
    //     },
    //     {
    //         id: 23,
    //         systemType: 'SINGER_PLUS',
    //         clientType: 'SINGER_PLUS_WEB',
    //         type: 'MENU',
    //         code: '1005',
    //         name: '系统设置',
    //         shortName: '系统设置',
    //         level: 1,
    //         chose: false,
    //         parentId: null,
    //         extData: '{}',
    //         children: [
    //             {
    //                 id: 24,
    //                 systemType: 'SINGER_PLUS',
    //                 clientType: 'SINGER_PLUS_WEB',
    //                 type: 'MENU',
    //                 code: '10050001',
    //                 name: '用户权限管理',
    //                 shortName: '用户权限管理',
    //                 level: 2,
    //                 chose: false,
    //                 parentId: 23,
    //                 extData:
    //                     '{"key":"userManagement","label":"用户权限管理","icon":"icon-yonghuquanxian","resourceKey":"systemSetting"}',
    //                 children: [
    //                     {
    //                         id: 25,
    //                         systemType: 'SINGER_PLUS',
    //                         clientType: 'SINGER_PLUS_WEB',
    //                         type: 'MENU',
    //                         code: '100500010001',
    //                         name: '角色权限',
    //                         shortName: '角色权限',
    //                         level: 3,
    //                         chose: true,
    //                         parentId: 24,
    //                         extData: '{"key":"RoleAuthority","label":"角色权限"}',
    //                         children: null,
    //                     },
    //                     {
    //                         id: 26,
    //                         systemType: 'SINGER_PLUS',
    //                         clientType: 'SINGER_PLUS_WEB',
    //                         type: 'MENU',
    //                         code: '100500010002',
    //                         name: '用户管理',
    //                         shortName: '用户管理',
    //                         level: 3,
    //                         chose: true,
    //                         parentId: 24,
    //                         extData: '{"key":"EmployeeList","label":"用户管理"}',
    //                         children: null,
    //                     },
    //                 ],
    //             },
    //         ],
    //     },
    // ];

    //匹配后端返回用户已开通的应用资源
    const { code, data } = await GlobalStore.querySystemMenuList();
    if (code === 0 && data) {
        GlobalStore.setMenuItems(data);
        const topMenuKey = data.map((item: { code: string }) => item.code);
        defaultMenuData.forEach((item) => {
            if (topMenuKey.includes(item.code)) {
                defaultMenu.push(item);
                //todo 舟易集团版的菜单不由前端区分 由后端返回
                // if (SingerArr.includes(item.resourceName)) {
                //     emit(
                //         'updateResource',
                //         SingerType[item.resourceName as keyof typeof SingerType],
                //     );
                // }
                if (item.code === '1003') {
                    // 有总部云管家资源时获取营销通环境
                    queryMarketEnv();
                }
            }
        });
        Storage.save('sourceList', JSON.stringify(data));
    }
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
                const defaultMenu = queryMenuList(defaultMenuData);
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
                const menuKey = getSelectedKeyByPath(location?.pathname) as MenuKey;
                if (menuKey) {
                    GlobalStore.setCurMenuKey(menuKey);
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
