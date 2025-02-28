export default {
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
    // 查询角色详情
    apiQueryTemplateDetail: {
        url: '/api/resource/tenant-resource-template/detail',
        method: 'post',
    },
    // 保存当前角色的资源模版
    apiSaveRoleTemplate: {
        url: '/api/resource/tenant-resource-template/save',
        method: 'post',
    },
    // 删除当前角色
    apiDeleteRoleById: {
        url: '/api/resource/tenant-resource-template/delete',
        method: 'post',
    },
    // 用户列表
    apiSystemUserList: {
        url: '/api/user/page',
        method: 'post',
    },
    // 保存用户
    apiSaveUserData: {
        url: '/api/user/add',
        method: 'post',
    },
    // 编辑用户
    apiUpdateUserData: {
        url: '/api/user/update',
        method: 'post',
    },
    //禁用用户
    apiDisableUser: {
        url: '/api/user/disable',
        method: 'post',
    },
    //启用用户
    apiEnableUser: {
        url: '/api/user/enable',
        method: 'post',
    },
    //查询自定义列
    apiQueryCustomColumn: {
        url: '/api/table-custom-column/query',
        method: 'get',
    },
    //保存自定义列
    apiSaveCustomColumn: {
        url: '/api/table-custom-column/save',
        method: 'post',
    },
};
