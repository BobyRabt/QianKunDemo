// 运行时配置

import { useEffect, useState, useCallback } from "react";
import UserInfoStore from "./store/UserInfoStore";
import * as Storage from '@/utils/storage';
import { listen, unlisten } from '@/utils/event';


// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{ name: string }> {
    return { name: '@umijs/max' };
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
        // headerToken: {
        //   colorBgHeader: 'linear-gradient( 270deg, #35AEFF 0%, #1876FF 100%)',
        // },
        contentStyle: {
            margin: 0,
            padding: 0,
            // height: 60,
            // background: 'linear-gradient( 270deg, #35AEFF 0%, #1876FF 100%)',
            // boxShadow: '0px 2px 17px 0px rgba(0,0,0,0.09)',
        },
    };
};

export const qiankun = {
    apps: [
        {
            name: 'singer-pc',
            entry: 'http://10.10.40.225:8001/singer-pc/',
        },
        {
            name: 'app3',
            entry: 'https://test4-portal.sobeter.com/saas/tologin',
        },
    ],
};


// src/app.ts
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
        }
    }, []);

    return {
        globalState,
        setGlobalState,
    };
}
