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
};

// 租户类型
type Tenant = {
    id: number;
    name: string;
    tenantType: 'TV' | 'SINGER' | 'SINGER_ULTRA' | 'SINGER_PLUS';
};

//舟易集团版子公司模式和二批商模式
type SingerPlusVersion = 'SubComp' | 'SecWholesaler';

//菜单的类型（区分tab）
type MenuKey = 'home' | 'enterprise' | 'headquarterSaas' | 'singer-pc' | 'systemSetting';

//微应用的类型
type MircoAppKey = 'singer-pc' | 'market-center';

declare const BASE_URL: string;
declare const AUTH_SPHERE: string;
declare const SAAS_URL: string;
declare const MARKET_URL: string;
