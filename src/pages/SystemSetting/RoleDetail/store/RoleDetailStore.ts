import { authSphereRequest } from '@/utils/request';
import { flow, makeAutoObservable } from 'mobx';

export default class RoleDetailStore {
    templateName = '';
    resourceIds = [];
    templatData = [];
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
    }

    fetchTemplateData = flow(function* (this: RoleDetailStore, param) {
        try {
            const params = Object.assign({}, param, { clientType: 'SINGER_PLUS_WEB' });
            const { code, data } = yield authSphereRequest('apiSystemRoleTemplate', params);
            if (code === 0 && data) {
                this.templatData = data[0].clients[0].resources;
            }
        } catch (error) {}
    });

    fetchRoleDetail = flow(function* (this: RoleDetailStore, param) {
        try {
            const { code, data } = yield authSphereRequest('apiQueryTemplateDetail', param);
            if (code === 0 && data) {
                const { resourceIds, templateName } = data;
                this.resourceIds = resourceIds;
                this.templateName = templateName;
            }
        } catch (error) {}
    });

    saveTemplateData = flow(function* (this: RoleDetailStore, param) {
        try {
            const { code, data } = yield authSphereRequest('apiSaveRoleTemplate', param);
            if (code === 0 && data) {
                console.log(data);
            }
        } catch (error) {}
    });
}
