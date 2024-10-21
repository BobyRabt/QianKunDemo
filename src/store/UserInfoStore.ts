import { action, observable } from 'mobx';

class UserInfoStore {
    @observable userInfo: UserInfo | undefined = undefined;

    @observable accountList: Account[] = [];

    @action
    setUserInfo = (_userInfo: UserInfo) => {
        this.userInfo = _userInfo;
    };

    @action
    setAccountList = (_list: Account[]) => {
        this.accountList = _list;
    };
}

export default new UserInfoStore();
