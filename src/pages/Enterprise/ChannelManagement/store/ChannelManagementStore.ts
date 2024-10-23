import request from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class ChannelManagementStore {
    dataSource = [];
    showLowLevelModal: boolean = false; //下级渠道弹窗展示

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setParams = (payload: any) => {
        // eslint-disable-next-line guard-for-in
        for (const i in payload) {
            this[i] = payload[i];
        }
    };

    // 获取渠道列表
    queryChannelList = flow(function* (this: ChannelManagementStore, param) {
        try {
            const { code, data } = yield request('apiGetChannelTree', param);
            if (code === 0 && data) {
                this.dataSource = data;
            }
        } catch {}
    });

    // 新增渠道
    addChannel = flow(function* (this: ChannelManagementStore, param) {
        try {
            return yield request('apiCreateChannel', param);
        } catch {}
    });

    // 新增渠道
    deleteChannel = flow(function* (this: ChannelManagementStore, param) {
        try {
            const { code, data } = yield request('apiDeleteChannel', param);
            if (code === 0 && data) {
                this.queryChannelList({});
            }
        } catch {}
    });

    updateChannel = flow(function* (this: ChannelManagementStore, param) {
        try {
            const { code, data } = yield request('apiUpdateChannel', param);
            if (code === 0 && data) {
                this.queryChannelList({});
            }
        } catch {}
    });
}
