import { initGlobalState, MicroAppStateActions } from 'qiankun';

const initialState = {
    authorization: '',
    refreshToken: '',
    userInfo: {
        name: 'test',
    },
};

// 初始化 state
const actions: MicroAppStateActions = initGlobalState(initialState);

export default actions;
