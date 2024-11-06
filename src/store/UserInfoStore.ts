import { action, observable } from 'mobx';

class UserInfoStore {
    @observable tenant: Tenant | null = null;

    @observable userInfo: UserInfo | null = null;

    @observable singerPlusVersion: SingerPlusVersion | null = null;

    @action
    setUserInfo = (_userInfo: UserInfo | null) => {
        if (!_userInfo) {
            this.userInfo = null;
            return;
        }
        this.userInfo = { ..._userInfo, appType: 'SINGER_PLUS_WEB' };
    };

    @action
    setTenant = (_tenant: Tenant | null) => {
        this.tenant = _tenant;
    };

    @action
    setSingerVersion = (_singerPlusVersion: SingerPlusVersion | null) => {
        this.singerPlusVersion = _singerPlusVersion;
    };
}

export default new UserInfoStore();
