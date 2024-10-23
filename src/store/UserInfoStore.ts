import { emit } from '@/utils/event';
import { action, observable } from 'mobx';

class UserInfoStore {
    @observable tenant: Tenant | null = null;

    @observable userInfo: UserInfo | null = null;

    @action
    setUserInfo = (_userInfo: UserInfo | null) => {
        if (!_userInfo) {
            this.userInfo = null;
            return;
        }
        this.userInfo = { ..._userInfo, appType: 'SINGER_PLUS_WEB' };
        emit('updateUserInfo', _userInfo);
    };

    @action
    setTenant = (_tenant: Tenant | null) => {
        this.tenant = _tenant;
    };
}

export default new UserInfoStore();
