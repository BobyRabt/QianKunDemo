import api from '@/api';
import UserInfoStore from '@/store/UserInfoStore';
import { emit } from '@/utils/event';
import * as Storage from '@/utils/storage';
import { message } from 'antd';
import Axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import qs from 'query-string';
import { version } from '../../package.json';

export interface CancelPromise<T> extends Promise<T> {
    cancel: (message?: string) => void;
}

export interface ResponseDateType<T = any> {
    code: number;
    data: T;
    message: string;
}

/**
 * 移除post或get请求参数中的值为空字符的，key-value
 * @param params 输入对象
 */
const removeEmpty = (params: object) => {
    if (params && Object.prototype.toString.call(params) === '[object Object]') {
        const obj = Object.create(params);
        for (const [key, value] of Object.entries(obj)) {
            if (value === '' || !value) {
                delete obj[key];
            }
        }
    }
    return params;
};

// 当前是否处于刷新token过程中
let isRefreshToken = false;

// 在刷新token过程中，缓存需要重发的请求的数组
let subscriber: any[] = [];

// 记录上一次刷新token的时间
// 正常情况下，一个短token的时效有30分钟～2个小时不等，
// 如果在5秒内连续出现两次token过期，那视为异常，直接跳登陆
let refreshTokenTime: number = 0;

// 获取到新的token后，遍历subscriber，重发请求
const onAccessTokenFetch = () => {
    subscriber.forEach((callback) => {
        callback();
    });
    subscriber = [];
};

const refreshTokenRequest = (error: any) => {
    const { url: requestUrl, headers: requestHeader } = error.config;

    if (requestUrl.includes('/auth/refresh-token')) {
        message.error('登录已过期，请重新登录');
        emit('tokenTimeout');
        return Promise.reject(error);
    } else {
        const token = Storage.load('authorization');
        const refreshToken = Storage.load('refreshToken');
        if (!token || !refreshToken) {
            message.error('登录已过期，请重新登录');
            emit('tokenTimeout');
            return Promise.reject(error);
        }
        return (
            authSphereRequest(
                'refreshAccessToken',
                { clientType: 'SINGER_PLUS_WEB', refreshToken },
                { 'Content-Type': 'application/json' },
            )
                //@ts-ignore
                .then(async ({ code, data }) => {
                    if (code === 0 && data) {
                        if (refreshTokenTime === 0) {
                            refreshTokenTime = Date.now();
                        } else {
                            if (Date.now() - refreshTokenTime < 5000) {
                                refreshTokenTime = 0;
                                message.error('登录已过期，请重新登录');
                                emit('tokenTimeout');
                                return Promise.reject(error);
                            } else {
                                refreshTokenTime = Date.now();
                            }
                        }

                        const { accessToken, refreshToken } = data;
                        Storage.save('authorization', accessToken);
                        Storage.save('refreshToken', refreshToken);

                        delete requestHeader.authorization;
                        onAccessTokenFetch();
                        isRefreshToken = false;
                    } else {
                        message.error('登录已过期，请重新登录');
                        emit('tokenTimeout');
                        return Promise.reject(error);
                    }
                })
                .catch(() => {
                    message.error('登录已过期，请重新登录');
                    emit('tokenTimeout');
                    return Promise.reject(error);
                })
                .finally(() => {
                    isRefreshToken = false;
                })
        );
    }
};

/**
 * 创建axios实例对象
 * 添加拦截器处理authorization
 * @param config axios配置对象
 */
export const createBaseAxios = (
    config: AxiosRequestConfig = {},
    authKey = 'authorization',
): AxiosInstance => {
    const instance = Axios.create({
        timeout: 30 * 1000,
        timeoutErrorMessage: '请求超时，请稍后再试',
        ...config,
    });

    // 处理token
    instance.interceptors.request.use((conf) => {
        // 处理token
        const authorization = Storage.load('authorization');
        if (authorization && authorization !== 'null') {
            if (!conf.headers.authorization) {
                conf.headers = Object.assign({}, conf.headers, {
                    authorization: authorization,
                });
            }
        }
        return conf;
    });

    instance.interceptors.response.use((response) => {
        console.log(`url=${response.config.url}, tranceId is ${response.headers['x-b3-traceid']}, statusCode is ${response.status}`)
        // 处理返回header的env环境变量
        if (response?.headers?.env && response.config.url === '/saas/pro/common/get-system-time') {
            return { code: 0, data: response?.headers.env };
        }
        const data = (response && response.data) || {};
        const { [authKey]: authorization } = (response && response.headers) || {};
        // 把authorization挂在到data上
        if (authorization) {
            data.authorization = authorization;
        }
        if (data.code !== 0) {
            message.error(data.message || '网络异常，请稍后再试！');
        }
        return data;
    });

    return instance;
};

/**
 * 创建axios实例对象
 * 添加拦截器处理相应异常流程
 * @param config
 * @param authKey
 */
export const createAxios = (config: AxiosRequestConfig = {}, authKey = 'authorization') => {
    const instance = createBaseAxios(config, authKey);

    // 响应中间处理层
    instance.interceptors.response.use(
        (response) => response,
        (error) => {
            const errorResponse = error.response;
            console.log(`## request error baseURL=${errorResponse.config.baseURL}, url=${errorResponse.config.url}, status=${errorResponse.status}, traceId=${errorResponse.headers?.['x-b3-traceid'] || 'null'}`);
            if (Axios.isCancel(error)) {
                return;
            }
            if (errorResponse) {
                const status = errorResponse.status;
                const errorResponseData = errorResponse.data;
                if (status >= 500) {
                    message.error(errorResponseData?.message || '网络异常，请稍后再试！');
                } else {
                    if (errorResponseData) {
                        if (status === 400) {
                            message.error(errorResponseData.message || '接口参数异常');
                        } else if (status === 401) {
                            const {
                                baseURL: requestBaseUrl,
                                url: requestUrl,
                                method: requestMethod,
                                headers: requestHeader,
                                params: requestParams,
                                data: requestData,
                            } = error.config;
                            if (requestUrl.includes('/auth/refresh-token')) {
                                message.error('登录已过期，请重新登录');
                                emit('tokenTimeout');
                                return Promise.reject(error);
                            }
                            const retryTokenRequest = new Promise((resolve) => {
                                const copyHeader = { ...requestHeader };
                                delete copyHeader.authorization;
                                subscriber.push(() => {
                                    resolve(
                                        getRequest(requestBaseUrl)(
                                            requestUrl,
                                            requestMethod === 'post'
                                                ? JSON.parse(requestData)
                                                : requestParams,
                                            copyHeader,
                                            requestMethod,
                                        ),
                                    );
                                });
                            });
                            if (!isRefreshToken) {
                                refreshTokenRequest(error);
                            }
                            isRefreshToken = true;
                            return retryTokenRequest;
                        } else if (status === 403) {
                            message.error(errorResponseData?.message || '无访问权限');
                        } else {
                            message.error(errorResponseData?.message || '网络异常，请稍后再试！');
                        }
                    } else {
                        message.error(errorResponseData?.message || '网络异常，请稍后再试！');
                    }
                }
            } else {
                message.error('网络异常，请稍后再试！');
            }
            return Promise.reject(error);
        },
    );
    return instance;
};

export type APIType = keyof typeof api;

/**
 * 为了兼容原来生命式到api定义方式和接口定义，并兼动态请求到不同到域，
 * 目前使用了一个高阶函数实现了网络请求工厂方法
 * 注意，原来API设计在post请求时，不支持同时使用params和body
 * @param url 请求域名
 */
export const requestFactory = (baseURL: string) => {
    const mockGet = (url: string, params?: any) => {
        const instance = Axios.create({});
        instance.interceptors.response.use((response) => {
            return response?.data || response || {};
        });
        return instance.get(url, { params });
    };

    const mockPost = (url: string, data?: any) => {
        const instance = Axios.create({});
        instance.interceptors.response.use((response) => {
            return response?.data || response || {};
        });
        return instance.post(url, data);
    };

    const sendRequest = <T = any>(
        name: string,
        data: any = {},
        header?: any,
        requestMethod?: string,
    ) => {
        let method = requestMethod || 'get';
        let url = name;

        const apiConfig = (api as any)[name] as ApiConfig;
        if (apiConfig?.mock) {
            if (apiConfig.method === 'get') {
                return mockGet(apiConfig.url, data);
            } else if (apiConfig.method === 'post') {
                return mockPost(apiConfig.url, data);
            }
        }

        if (apiConfig) {
            url = apiConfig.url;
            method = apiConfig.method;
        }

        // 默认使用json，如果需要使用form，可以在header中指定
        const contentType = 'application/json; charset=UTF-8';

        let headers: any = {
            'Content-Type': contentType,
            'zp-sys-name': 'starship',
            'zp-sys-ver': version,
        };

        // 统一header
        headers['sgId'] = UserInfoStore.tenant?.id;
        headers['tenant-id'] = UserInfoStore.tenant?.id;
        headers['tenant-type'] = UserInfoStore.tenant?.tenantType;

        if (header) {
            headers = Object.assign({}, headers, header);
        }

        const instance = createAxios({
            headers,
            baseURL,
            transformRequest: (_data, _headers) => {
                // 获取网络请求到Content-Type
                const ct =
                    _headers['Content-Type'] ||
                    _headers.post['Content-Type'] ||
                    _headers.put['Content-Type'] ||
                    _headers.patch['Content-Type'];
                // 如果请求指定为form，则使用qs拼装一下
                if (ct === 'application/x-www-form-urlencoded') {
                    return qs.stringify(_data);
                }
                if (ct === 'multipart/form-data') {
                    return _data;
                }
                return JSON.stringify(_data);
            },
        });

        const params = ['get', 'delete'].includes(method.toLowerCase()) ? 'params' : 'data';

        let canceler: (message?: string) => void;

        const request = instance.request({
            url,
            // @ts-ignore
            method,
            headers,
            [params]: removeEmpty(data),
            cancelToken: new Axios.CancelToken((cancel) => {
                canceler = cancel;
            }),
        }) as CancelPromise<ResponseDateType<T>>;

        request.cancel = (message?: string) => {
            canceler && canceler(message);
        };

        return request;
    };

    sendRequest.queryAPI = async <T = any>(
        apiName: APIType,
        params: any,
        cb?: (data: T) => void,
    ) => {
        try {
            // @ts-ignore
            const { code, data } = await sendRequest<T>(apiName, params);
            if (code === 0) {
                cb?.(data);
            }
        } catch (error) {
            console.log(error);
        }
    };

    return sendRequest;
};

export const request = requestFactory(BASE_URL);
export const authSphereRequest = requestFactory(AUTH_SPHERE);
export const saasRequest = requestFactory(SAAS_URL);

// 根据域名，使用不同的请求对象
const getRequest = (url: string) => {
    if (!url) {
        return request;
    }
    if (url.includes(BASE_URL)) {
        return request;
    } else if (url.includes(AUTH_SPHERE)) {
        return authSphereRequest;
    } else if (url.includes(SAAS_URL)) {
        return saasRequest;
    }
    return request;
};

export default request;
