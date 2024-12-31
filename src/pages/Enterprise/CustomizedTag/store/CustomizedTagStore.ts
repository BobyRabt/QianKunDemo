import request from '@/utils/request';
import { action, flow, makeAutoObservable } from 'mobx';

export default class CustomizedTagStore {
    listLoading: boolean = false;
    pageData: any[] = [];
    addTagModalVisible: boolean = false; //编辑标签弹窗

    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    @action
    setParams = (payload: any) => {
        // eslint-disable-next-line guard-for-in
        for (const i in payload) {
            // @ts-ignore
            this[i] = payload[i];
        }
        this.fetchListData({});
    };

    fetchListData = flow(function* (this: CustomizedTagStore, param) {
        try {
            this.listLoading = true;
            const { code, data } = yield request('aipQueryTagList', param);
            if (code === 0 && data) {
                this.pageData = data;
            }
        } catch (error) {
        } finally {
            this.listLoading = false;
        }
    });

    saveTagData = flow(function* (this: CustomizedTagStore, params) {
        try {
            return yield request('apiSaveTagrData', params);
        } catch (error) {
            console.error(error);
        }
    });
}
