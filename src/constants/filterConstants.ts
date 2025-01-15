import dayjs from 'dayjs';

type SELECT_OPTION = {
    name: string;
    vale: string | number;
};

export type FILTER_ITEM = {
    name: string;
    mode: string;
    placeholder?: string;
    label: string; // 筛选项的label值
    paramName: string; // 调用搜索时传递的变量名
    value: string;
    defaultValue?: number | string | Array<any>; // 默认显示值 用于reset
    list?: SELECT_OPTION[];
    apiName?: string; // 组件内调用的接口API 用于点击时才触发查询
    multiple?: boolean; // 是否多选
    params?: any; // 用于请求接口额外传递的参数
    configId?: number | string; // 用于将后端的数据映射为标准的id
    configName?: number | string; // 用于将后端的数据映射为标准的name
    host?: string; // 请求后端服务 singerPro专业版
    labelList?: Array<any>; //多选 映射对应的label 用于导出时传给后端
    disabled?: boolean; // 控制筛选项是否可选
    onlyLeaf?: boolean; // 只选择叶子节点
    preLoad?: boolean; // 控制是否预加载 方便传参回显
};

export const FilterItems = {
    INPUT: 'INPUT',
    SELECT: 'SELECT',
    SELECT_FILTER: 'SELECT_FILTER',
    SELECT_TREE: 'SELECT_TREE',
    CASCADER: 'CASCADER',
    RANGEPICKER: 'RANGEPICKER',
    DATEPICKER: 'DATEPICKER',
    MONTHPICKER: 'MONTHPICKER',
};

// 按钮类型
export const ButtonType = {
    QUERY: 'query',
    RESET: 'reset',
    EXPORT: 'export',
};

// 过滤项类型
export const FilterMode = {
    SIMPLE: 'simple',
    DEFAULT: 'default',
    ADVANCED: 'advanced',
};

export const FILTER_ARR = {
    //下游企业
    downstreamEnterprise: [
        {
            name: FilterItems.INPUT,
            mode: FilterMode.DEFAULT,
            placeholder: '请输入下游企业名称、联系人、手机号查询',
            paramName: 'keyWord',
            label: '',
            value: '',
            defaultValue: '',
        },
        {
            name: FilterItems.SELECT,
            mode: FilterMode.DEFAULT,
            paramName: 'bindStatus',
            label: '授权状态',
            multiple: false,
            value: '',
            defaultValue: '',
            list: [
                {
                    value: 'YES',
                    label: '已授权',
                },
                {
                    value: 'NO',
                    label: '未授权',
                },
            ],
        },
        {
            name: FilterItems.CASCADER,
            mode: FilterMode.DEFAULT,
            paramName: 'region',
            label: '省市',
            multiple: false,
            value: null,
            defaultValue: null,
            apiName: 'apiSubCompanyRegionList',
            configId: 'id',
            configName: 'name',
            onlyLeaf: true,
            preLoad: true,
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'channel',
            label: '渠道类型',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiDownstreamEnterpriseChannelList',
            configId: 'id',
            configName: 'name',
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'level',
            label: '层级',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiDownstreamEnterpriseLevelList',
            configId: 'id',
            configName: 'name',
        },
    ],
    //移交客户
    handoverCustomer: [
        {
            name: FilterItems.SELECT_TREE,
            mode: FilterMode.DEFAULT,
            placeholder: '请选择',
            label: '片区',
            multiple: true,
            paramName: '',
            value: '',
            defaultValue: '',
            apiName: '',
            configId: 'id',
            configName: 'name',
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: '',
            label: '所属业务员',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: '',
            configId: '',
            configName: '',
        },
        {
            name: FilterItems.SELECT,
            mode: FilterMode.DEFAULT,
            paramName: '',
            label: '状态',
            multiple: false,
            value: '',
            defaultValue: '',
            list: [
                {
                    value: 'YES',
                    label: '已移交',
                },
                {
                    value: 'NO',
                    label: '未移交',
                },
            ],
        },
        {
            name: FilterItems.INPUT,
            mode: FilterMode.DEFAULT,
            placeholder: '请输入客户名称/编码搜索',
            paramName: 'keyword',
            label: '',
            value: '',
            defaultValue: '',
        },
    ],
    //商品管理
    goodsManagement: [
        {
            name: FilterItems.INPUT,
            mode: FilterMode.DEFAULT,
            placeholder: '请输入编号、商品名称、助记名、条码、库区查询',
            paramName: 'keyword',
            label: '',
            value: '',
            defaultValue: '',
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'brandName',
            label: '品牌',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiGoodsBrandList',
            configId: 'id',
            configName: 'name',
        },
    ],
    //商品管理下发弹窗
    goodsManagementDistribute: [
        {
            name: FilterItems.INPUT,
            mode: FilterMode.DEFAULT,
            placeholder: '请输入企业名称',
            paramName: 'keyword',
            label: '',
            value: '',
            defaultValue: '',
        },
    ],
    //下游企业-采销协同-客户弹窗
    selectCustomer: [
        {
            name: FilterItems.INPUT,
            mode: FilterMode.DEFAULT,
            placeholder: '请输入客户名称',
            paramName: 'keyword',
            label: '',
            value: '',
            defaultValue: '',
        },
    ],
    // 促销执行统计
    promotionExecutionAnalyse: [
        {
            name: FilterItems.RANGEPICKER,
            mode: FilterMode.DEFAULT,
            label: '日期',
            defaultValue: '',
            value: '',
            paramName: 'statPeriod',
            startDateName: 'beginDate',
            endDateName: 'endDate',
            beginDate: dayjs().startOf('month').format('YYYY-MM-DD'),
            endDate: dayjs().format('YYYY-MM-DD'),
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'cidList',
            label: '下游企业',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiSubCompanyList',
            configId: 'cid',
            configName: 'cid_name',
            preLoad: true,
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'sg_promotion_id',
            label: '促销活动',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiQueryPromotionList',
            configId: 'sg_promotion_id',
            configName: 'sg_promotion_name',
        },
    ],
    // 返利执行分析
    rebateImplementAnalyse: [
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'cid',
            label: '下游企业',
            multiple: false,
            required: true,
            value: '',
            defaultValue: '',
            apiName: 'apiSubCompanyList',
            configId: 'cid',
            configName: 'cid_name',
            preLoad: true,
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'agreement_id',
            label: '返利方案',
            multiple: false,
            disabled: true, //默认不展示 选择了下游企业后展示
            placeholder: '请选择下游企业',
            value: '',
            defaultValue: '',
            apiName: 'apiAgreementAchieveList',
            configId: 'agreement_id',
            configName: 'name',
            params: {
                cid: '',
            },
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'goods_id',
            label: '商品',
            multiple: false,
            disabled: true, //默认不展示 选择了下游企业后展示
            placeholder: '请选择下游企业',
            value: '',
            defaultValue: '',
            apiName: 'apiOriginGoodsList',
            configId: 'id',
            configName: 'name',
            params: {
                cid: '',
            },
        },
    ],
    // 检核执行分析
    auditPerformanAnalyse: [
        {
            name: FilterItems.RANGEPICKER,
            mode: FilterMode.DEFAULT,
            label: '日期',
            defaultValue: '',
            value: '',
            paramName: 'statPeriod',
            startDateName: 'dateRangeStart',
            endDateName: 'dateRangeEnd',
            beginDate: dayjs().startOf('month').format('YYYY-MM-DD'),
            endDate: dayjs().format('YYYY-MM-DD'),
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'cid',
            label: '下游企业',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiSubCompanyList',
            configId: 'cid',
            configName: 'cid_name',
            preLoad: true,
        },
        {
            name: FilterItems.SELECT_FILTER,
            mode: FilterMode.DEFAULT,
            paramName: 'id',
            label: '任务',
            multiple: false,
            value: '',
            defaultValue: '',
            apiName: 'apiQueryAuditListAll',
            configId: 'id',
            configName: 'taskName',
        },
    ],
};
