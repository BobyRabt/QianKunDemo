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
    icon?: ReactNode;
    component: (props?: any) => JSX.Element;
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
};

// 租户类型
type Tenant = {
    id: number;
    name: string;
    tenantType: 'TV' | 'SINGER' | 'SINGER_ULTRA' | 'SINGER_PLUS';
};

// 总部平台资源类型
type Resource = {
    appType: 'SINGER_PLUS_WEB';
    orgId: number;
    parentResourceId: number;
    resourceCode: number;
    resourceId: number;
    resourceName: string;
    resourceType: 'MENU' | 'BUTTON' | 'LINK';
};

//舟易集团版子公司模式和二批商模式
type SingerPlusVersion = 'SubComp' | 'SecWholesaler'

declare const BASE_URL: string;
declare const AUTH_SPHERE: string;
declare const SAAS_URL: string;
declare const SINGER_URL: string;
