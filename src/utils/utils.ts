import Cookies from 'js-cookies';
import qs from 'querystring';

// 从url 中获取参数
export const getUrlParams = () => {
    // 如果URL路径中存在，则从URL取得token, cid,如果没有则从cookie中取,否则报错
    const questionMarkIndex = window.location.href.indexOf('?');
    const searchString =
        questionMarkIndex !== -1 ? window.location.href.slice(questionMarkIndex + 1) : '';
    if (searchString !== '') {
        const searchParams = qs.parse(searchString);
        if (searchParams) {
            return searchParams;
        }
    } else {
        // 从cookie中读取
        const userId = Cookies.getItem('uid');
        return {
            userId,
        };
    }
};

/**
 * @Description: 从树形结构中取值
 * @params: sourceData 数据源（树形结构数据）
 * @params: targetValue 目标比较数据
 * @params: labelName 取的label的名称 默认 title
 * @params: compareName 数据源中用于比较的值 默认 value
 * @params: childrenLabel 子节点名称 默认 children
 * @return {type}
 */
export const findFromTree = (
    sourceData,
    targetValue,
    labelName = 'title',
    compareName = 'value',
    childrenLabel = 'children',
) => {
    let result;
    for (const index in sourceData) {
        const item = sourceData[index];
        if (item[compareName] ? item[compareName] : item['key'] === targetValue) {
            result = item[labelName];
            break;
        } else if (item[childrenLabel] && item[childrenLabel].length) {
            result = findFromTree(
                item[childrenLabel],
                targetValue,
                labelName,
                compareName,
                childrenLabel,
            );
            if (result) {
                break;
            }
        }
    }
    return result;
};

export const findLabelsFromTree = (dataList: any[], stateValue: any[], name: string) => {
    const list: any[] = [];
    const labelList: any[] = [];
    const forFn = (dataList: any[]) => {
        dataList &&
            dataList.length &&
            dataList.map((data) => {
                list.push(data);
                const childList = data.children && data.children.length ? data.children : null;
                forFn(childList);
            });
    };
    forFn(dataList);
    list.forEach((label) => {
        (stateValue || []).forEach((i) => {
            if (label.value === i || label.key === i) {
                labelList.push(label[name ? name : 'label']);
            }
        });
    });
    return labelList;
};

export function toPercentage(decimal: number) {
    return (decimal * 100).toFixed(2) + '%'; // 将小数乘以100，并保留两位小数，再加上百分号
}

// 保留两位小数
export function roundToDecimal(num: number, decimalPlaces: number) {
    const multiplier = Math.pow(10, decimalPlaces);
    return Math.round(num * multiplier) / multiplier;
}
