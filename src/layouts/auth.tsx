import UserInfoStore from '@/store/UserInfoStore';
import { listen } from '@/utils/event';
import * as Storage from '@/utils/storage';
import { useEffect } from 'react';
import { history, Outlet } from 'umi';

export default () => {
    if (!UserInfoStore.tenant) {
        const cacheTenant = Storage.load('tenant');
        if (cacheTenant) {
            UserInfoStore.setTenant(JSON.parse(cacheTenant));
        }
    }
    if (!UserInfoStore.userInfo) {
        const cacheUser = Storage.load('userInfo');
        if (cacheUser) {
            UserInfoStore.setUserInfo(JSON.parse(cacheUser));
        }
    }

    useEffect(() => {
        listen('tokenTimeout', () => {
            console.log(`## 处理token过期 ...`);
            Storage.remove('authorization');
            Storage.remove('refreshToken');
            Storage.remove('tenant');
            Storage.remove('userInfo');
            UserInfoStore.setUserInfo(null);
            UserInfoStore.setTenant(null);
            history.replace('/login');
        });

        const cacheToken = Storage.load('authorization');
        const refreshToken = Storage.load('refreshToken');
        if (!cacheToken || !refreshToken) {
            history.replace('/login');
        }
    }, []);

    return <Outlet />;
};
