declare module '*.css';
declare module '*.less';
declare module '*.png';
declare module '*.jpg';
declare module '*.jpeg';
declare module '*.svg' {
    export function ReactComponent(props: React.SVGProps<SVGSVGElement>): React.ReactElement;
    const url: string;
    export default url;
}

type ApiConfig = {
    url: string;
    method: 'get' | 'post';
    mock: boolean;
};

type Tab = {
    label: string;
    children?: any;
    key: string;
    destroyInactiveTabPane?: boolean;
    closable?: boolean;
    disabled?: boolean;
    icon?: ReactNode;
    component?: (props?: any) => JSX.Element;
    menuKey?: MenuKey; // 资源名称
    mircoAppName?: MircoAppKey; // 微应用名称
    isMircoApp?: boolean; // 是否是微应用tab
};

type UserInfo = {
    id: number;
    sgId: number;
    username: string;
    realName: string;
    avatar: string;
    userType: 'DEVELOP' | 'CUSTOMER';
    expireAt: string;
    rowState: 'ON' | 'OFF';
    appType: 'SINGER_PLUS_WEB' | 'SINGER_ULTRA_WEB';
    erpCode: string;
    mmsCode: string;
    companyType: SingerPlusVersion; //待定
};

// 租户类型
type Tenant = {
    id: number;
    name: string;
    tenantType: 'TV' | 'SINGER' | 'SINGER_ULTRA' | 'SINGER_PLUS';
};

//舟易集团版子公司模式和二批商模式
type SingerPlusVersion = 'SINGER_GROUP' | 'PLATFORM_ERP' | 'WU_DE_LI';

//菜单的类型（区分tab）
type MenuKey = 'enterprise' | 'headquarterSaas' | 'singer-pc' | 'systemSetting';

//微应用的类型
type MircoAppKey = 'singer-pc' | 'market-center';

// 后端返回的菜单的数据类型
type MenuData = {
    id: number;
    systemType: 'SINGER' | 'SINGER_PLUS' | 'TV' | 'SAAS' | 'HOP'; //系统类型：
    clientType:
        | 'SINGER_APP'
        | 'SINGER_WEB'
        | 'TV'
        | 'SINGER_PLUS_WEB'
        | 'SINGER_PLUS_BIND_H5'
        | 'HOP_WEB'
        | 'HOP_BIND_H5'; //客户端类型：
    type: 'MENU'; //类型枚举：
    code: string; //编码
    name: string; //名称
    shortName: string; //简写名
    level: number; //层级，1为根节点
    chose: boolean;
    parentId: number | undefined | null; //父级id，为空表示根节点
    extData: string; //JSON字符串，'{"key":"headquarterReport","label":"集团报表","icon":"icon-zongbubaobiao","resourceKey":"headquarterSaas"}'
    children: MenuData[] | undefined | null; //子节点
};

declare const ENV: string;
declare const BASE_URL: string;
declare const AUTH_SPHERE: string;
declare const SAAS_URL: string;
declare const MARKET_URL: string;
