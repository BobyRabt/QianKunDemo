import { action, observable } from 'mobx';
import { emit } from '@/utils/event';

class UserInfoStore {
    @observable tenant: Tenant | null = null;

    @observable userInfo: UserInfo | undefined = undefined;

    @action
    setUserInfo = (_userInfo: UserInfo) => {
        console.log(`## 设置userInfo=${JSON.stringify(_userInfo)}`);
        if (!_userInfo) {
            return;
        }
        this.userInfo = {..._userInfo, appType: 'SINGER_PLUS_WEB'};
        emit('updateUserInfo', _userInfo);
    };

    @action
    setTenant = (_tenant: Tenant) => {
        console.log(`## 设置tenant=${JSON.stringify(_tenant)}`);
        this.tenant = _tenant;
    };
}

export default new UserInfoStore();
