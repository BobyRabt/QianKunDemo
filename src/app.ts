// 运行时配置

import { listen, unlisten } from '@/utils/event';
import * as Storage from '@/utils/storage';
import { useCallback, useEffect, useState } from 'react';
import UserInfoStore from './store/UserInfoStore';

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
        logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
        menu: {
            locale: false,
        },
        layout: 'top',
        fixedHeader: true,
        token: {
            bgLayout: '#ffffff',
            colorBgHeader: 'linear-gradient( 270deg, #35AEFF 0%, #1876FF 100%)',
        },
        contentStyle: {
            margin: 0,
            padding: 0,
        },
        iconfontUrl: '//at.alicdn.com/t/c/font_4623872_bb6mmso7xdq.js',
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
    const [globalState, setGlobalState] = useState<any>({
        authorization: '',
        refreshToken: '',
        userInfo: UserInfoStore.userInfo,
    });

    const handlerUserInfo = useCallback(() => {
        if (UserInfoStore.userInfo) {
            setGlobalState({
                userInfo: UserInfoStore.userInfo,
                authorization: Storage.load('authorization'),
                refreshToken: Storage.load('refreshToken'),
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
