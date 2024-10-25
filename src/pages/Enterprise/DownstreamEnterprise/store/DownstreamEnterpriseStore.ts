import request from '@/utils/request';
import { message } from 'antd';
import { action, flow, makeAutoObservable } from 'mobx';

export default class DownstreamEnterpriseStore {
    addEnterpriseModal: boolean = false; //创建下游企业弹窗
    synConfigureModal: boolean = false; //采销协同弹窗
    dataSource = [];
    queryParams = {
        current: 1,
        pageSize: 10,
        total: 0,
    };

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

    // 获取下游企业列表
    queryDownstreamEnterpriseList = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const params = Object.assign(
                {},
                this.queryParams,
                { size: this.queryParams.pageSize },
                param,
            );
            const { code, data } = yield request('apiQueryDownstreamEnterpriseList', params);
            if (code === 0 && data) {
                const { records, current, size, total } = data;
                this.dataSource = records;
                this.queryParams = { current, pageSize: size, total };
            }
        } catch {}
    });

    // 新建下游企业
    addDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiAddDownstreamEnterprise', param);
            if (code === 0) {
                message.success('新建成功');
                this.addEnterpriseModal = false;
                this.queryDownstreamEnterpriseList({});
            }
        } catch {}
    });

    // 绑定下游企业
    bindDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiBindDownstreamEnterprise', param);
            if (code === 0) {
                message.success('绑定成功');
                this.queryDownstreamEnterpriseList({});
            }
        } catch {}
    });

    // 解绑下游企业
    unbindDownstreamEnterprise = flow(function* (this: DownstreamEnterpriseStore, param) {
        try {
            const { code } = yield request('apiUnbindDownstreamEnterprise', param);
            if (code === 0) {
                message.success('解绑成功');
                this.queryDownstreamEnterpriseList({});
            }
        } catch {}
    });
}
