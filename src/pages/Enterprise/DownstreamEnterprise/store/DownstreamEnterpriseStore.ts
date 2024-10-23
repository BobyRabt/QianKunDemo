import request from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class DownstreamEnterpriseStore {
    showEnterpriseModal: boolean = false;
    dataSource = [];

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
    queryChannelList = flow(function* (this: DownstreamEnterpriseStore) {
        try {
            const { code, data } = yield request('getChannelTree', {});
            if (code === 0 && data) {
                this.dataSource = data;
            }
        } catch {}
    });
}
