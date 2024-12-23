import request from '@/utils/request';
import { message } from 'antd';
import { action, flow, makeAutoObservable } from 'mobx';

// 定义渠道数据的类型
interface Channel {
    id: number;
    name: string;
    sortNum: number | null;
    parentId: number | null;
    children?: Channel[];
}

export default class ChannelManagementStore {
    dataSource: Channel[] = [];
    showLowLevelModal: boolean = false; //下级渠道弹窗展示
    tableKey: number = 0; //用来触发树状表格的异步展开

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
                const children = data.map((item: { parentId: number }) => {
                    item.parentId = -1;
                    return item;
                });
                this.dataSource = [
                    {
                        id: -1,
                        name: '全部',
                        sortNum: null,
                        parentId: null,
                        children: children,
                    },
                ];
                this.tableKey = 1;
            }
        } catch {}
    });

    // 新增渠道
    addChannel = flow(function* (this: ChannelManagementStore, param) {
        try {
            const { code } = yield request('apiCreateChannel', param);
            if (code === 0) {
                message.success('新增成功');
                this.setParams({ showLowLevelModal: false });
                this.queryChannelList({});
            }
        } catch {}
    });

    // 删除渠道
    deleteChannel = flow(function* (this: ChannelManagementStore, param) {
        try {
            const { code, message: msg } = yield request('apiDeleteChannel', param);
            if (code === 0) {
                message.success('删除成功');
                this.queryChannelList({});
            } else {
                message.error(msg);
            }
        } catch {}
    });

    // 更新渠道
    updateChannel = flow(function* (this: ChannelManagementStore, param) {
        try {
            const { code } = yield request('apiUpdateChannel', param);
            if (code === 0) {
                message.success('更新成功');
                this.setParams({ showLowLevelModal: false });
                this.queryChannelList({});
            }
        } catch {}
    });
}
