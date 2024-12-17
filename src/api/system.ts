export default {
    // 用户列表
    apiSystemUserList: {
        url: '/api/user/page',
        method: 'post',
    },
    // 菜单列表
    apiSystemMenuList: {
        url: '/api/resource/current-user-resource',
        method: 'post',
    },
    // 角色权限列表
    apiSystemRoleAuthorityList: {
        url: '/api/resource/tenant-resource-template/list',
        method: 'post',
    },
    // 查询当前角色的资源模版
    apiSystemRoleTemplate: {
        url: '/api/resource/tenant-resource',
        method: 'post',
    },
    // 保存当前角色的资源模版
    apiSaveRoleTemplate: {
        url: '/api/resource/tenant-resource-template/save',
        method: 'post',
    },
};
