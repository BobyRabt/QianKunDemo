import qs from 'query-string';

export const getHashParams = (): any => {
    const hash = window.location.hash;
    if (!hash || !hash.includes('?')) {
        return {};
    }
    const sub = hash.substring(hash.indexOf('?') + 1);
    const p = qs.parse(sub);
    return p || {};
}

export const getHashTab = (): string => {
    const params = getHashParams();
    return params?.tab || '';
}