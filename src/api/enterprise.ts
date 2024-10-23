export default {
    // 渠道管理-渠道列表
    getChannelTree: {
        url: '/api/channel/tree',
        method: 'get',
    },
    // 渠道管理-创建渠道
    createChannel: {
        url: '/api/channel/add',
        method: 'post',
    },
    // 渠道管理-删除渠道
    deleteChannel: {
        url: '/api/channel/delete',
        method: 'post',
    },
    // 渠道管理-更新渠道
    updateChannel: {
        url: '/api/channel/update',
        method: 'post',
    },
};
