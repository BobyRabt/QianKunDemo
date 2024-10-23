// 运行时配置
import titleImg from '@/assets/img/tittle.png';
import { listen, unlisten } from '@/utils/event';
import * as Storage from '@/utils/storage';
import { useCallback, useEffect, useState } from 'react';
import UserInfoStore from './store/UserInfoStore';
import { emit } from '@/utils/event';

// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{ name: string; avatar: string }> {
    return {
        name: '测试账号',
        avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
    };
}

export const layout = () => {
    return {
        menu: {
            locale: false,
        },
        layout: 'top',
        fixedHeader: true,
        logout: {
            name: '测试账号',
            avatar: 'https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png',
        },
        menuHeaderRender: () => {
            return <img style={{ width: 140, height: 25 }} src={titleImg}></img>;
        },
        contentStyle: {
            margin: 0,
            padding: 0,
            backgroundColor: '#ffffff',
        },
        footerRender: false,
        iconfontUrl: '//at.alicdn.com/t/c/font_4623872_hny225brcta.js',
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
    // 处理长token过期
    // 短token过期各个子应用自己刷新
    const handleTokenExpire = useCallback(() => {
        emit('tokenTimeout');
    }, []);

    const [globalState, setGlobalState] = useState<any>({
        authorization: '',
        refreshToken: '',
        tenant: UserInfoStore.tenant,
        userInfo: UserInfoStore.userInfo,
        onTokenExpire: handleTokenExpire,
    });

    const handlerUserInfo = useCallback(() => {
        if (UserInfoStore.userInfo) {
            setGlobalState({
                authorization: Storage.load('authorization'),
                refreshToken: Storage.load('refreshToken'),
                tenant: UserInfoStore.tenant,
                userInfo: UserInfoStore.userInfo,
                onTokenExpire: handleTokenExpire,
            });
        }
    }, []);

    useEffect(() => {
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
