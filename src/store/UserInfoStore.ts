import { action, observable } from 'mobx';
import { emit } from '@/utils/event';

class UserInfoStore {
    @observable tenant: Tenant | null = null;

    @observable userInfo: UserInfo | undefined = undefined;

    @action
    setUserInfo = (_userInfo: UserInfo) => {
        this.userInfo = _userInfo;
        emit('updateUserInfo', _userInfo);
    };

    @action
    setTenant = (_tenant: Tenant) => {
        this.tenant = _tenant;
    };
}

export default new UserInfoStore();
