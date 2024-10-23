export default {
    // 渠道管理-渠道列表
    apiGetChannelTree: {
        url: '/api/channel/tree',
        method: 'get',
    },
    // 渠道管理-创建渠道
    apiCreateChannel: {
        url: '/api/channel/add',
        method: 'post',
    },
    // 渠道管理-删除渠道
    apiDeleteChannel: {
        url: '/api/channel/delete',
        method: 'post',
    },
    // 渠道管理-更新渠道
    apiUpdateChannel: {
        url: '/api/channel/update',
        method: 'post',
    },
};
