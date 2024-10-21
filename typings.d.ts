declare module '*.css';
declare module '*.less';
declare module '*.png';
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
    cid: number;
    uid: number;
    username: string;
    realName: string;
    avatar: string;
    userType: 'DEVELOP' | 'CUSTOMER';
    appType: APP_TYPE;
};

declare const BASE_URL: string;
declare const AUTH_SPHERE: string;
