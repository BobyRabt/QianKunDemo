import { Outlet } from 'umi';
import { useEffect } from 'react';
import * as Storage from '@/utils/storage';
import { history } from 'umi';
import { listen } from '@/utils/event';
import UserInfoStore from '@/store/UserInfoStore';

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
            Storage.remove('authorization');
            Storage.remove('refreshToken');
            Storage.remove('tenant');
            Storage.remove('userInfo');
            history.replace('/login');
        });

        const cacheToken = Storage.load('authorization');
        if (!cacheToken) {
            history.replace('/login');
        }
    }, []);

    return <Outlet />;
}
