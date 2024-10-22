import FilterItem, { FilterType } from '@/components/FilterItem';
import { ButtonType, FilterItems } from '@/constants/filterConstants';
import UserInfoStore from '@/store/UserInfoStore';
import request from '@/utils/request';
import { Button, DatePicker, Input, Select, Tag, TreeSelect } from 'antd';
import dayjs from 'dayjs';
import { cloneDeep, keys } from 'lodash';
import { observer } from 'mobx-react-lite';
import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import styled from 'styled-components';
import FilterLayout from '../FilterLayout';
import IconFont from '../IconFont';

const Container = styled.div`
    display: flex;
    flex-wrap: wrap;
    background-color: #fff;

    .row {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        margin-right: 10px;
    }
    .advanced-filter {
        transition: all 0.3s;
        margin-right: -10px;
        overflow: hidden;
    }

    .line-filter {
        display: flex;
        width: 100%;
        justify-content: space-between;
    }

    .item {
        margin-right: 15px;
        margin-bottom: 10px;
    }

    .ant-input {
        height: 26px;
        line-height: 26px;
        padding-top: 0;
        padding-bottom: 0;
        input {
            font-size: 12px;
            color: #111d37;
        }
    }

    .ant-select-multiple .ant-select-selector {
        padding: 2px 4px;
        &::after {
            line-height: 20px;
        }
    }

    .ant-select-multiple .ant-select-selection-item {
        line-height: 16px;
        height: 20px;
        border-radius: 3px;
    }

    .ant-select-selection {
        border-radius: 3px;
    }

    .ant-input-affix-wrapper {
        width: auto;
    }

    .ant-select-selection--single {
        height: 26px;
        line-height: 26px;
    }

    .ant-select-single:not(.ant-select-customize-input) .ant-select-selector {
        height: 26px;
        line-height: 26px;
    }
    .mr-10 {
        margin-right: 10px;
    }

    .ant-select-single .ant-select-selector .ant-select-selection-item {
        line-height: 24px;
    }

    .ant-select-selection__rendered {
        line-height: 26px;
    }

    .ant-select-selection--multiple > ul > li,
    .ant-select-selection--multiple .ant-select-selection__rendered > ul > li {
        line-height: 18px;
        height: 20px;
    }

    .ant-select-selection--multiple {
        min-height: 26px;
    }

    .ant-select {
        font-size: 12px;
    }

    .ant-input {
        border-radius: 3px;
    }

    .ant-select-multiple .ant-select-selection-item {
        height: 18px;
    }

    .ant-cascader-picker-show-search .ant-cascader-input.ant-input {
        width: 100%;
    }
    .ant-cascader-picker-clear {
        right: 8px;
    }
    .ant-cascader-picker-arrow {
        margin-top: -10px;
    }

    .ant-calendar-picker-clear,
    .ant-calendar-picker-icon {
        margin-top: -7px;
    }

    .ant-cascader-picker-label {
        padding-left: 0;
    }

    .timeType .ant-select-selector {
        padding: 0;
    }
    input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
        -webkit-appearance: none;
    }
    input[type='number'] {
        -moz-appearance: textfield;
    }
    .ant-input-clear-icon:last-child {
        margin-right: 6px;
    }
`;

const SelectItem = styled.div`
    height: 58px;
    width: 200px;
    .userRow {
        display: flex;
        align-items: center;
    }
    .realName {
        font-size: 14px;
        color: #111d37;
    }
    .postArea {
        height: 16px;
        border-radius: 2px;
        opacity: 0.5;
        border: 1px solid #1678ff;
        text-align: center;
        line-height: 16px;
        margin: 0 4px;
    }
    .post {
        font-size: 10px;
        color: #1777ff;
    }
    .stateArea {
        width: 38px;
        height: 16px;
        background: #db181b;
        border-radius: 2px;
        text-align: center;
        line-height: 16px;
    }
    .state {
        font-size: 10px;
        color: #fff;
    }
    .lastName {
        font-size: 12px;
        color: #abacb1;
        margin-top: 4px;
    }
`;

const ButtonGroup = styled.div`
    margin-bottom: 16px;
    min-width: max-content;
    text-align: right;

    .ant-btn {
        height: 26px;
        font-size: 12px;
    }

    .buttons {
        vertical-align: top;
        display: inline-block;
        .ant-btn {
            border-radius: 2px;
            margin-right: 10px;
            vertical-align: middle;
            color: #0d2347;
            border-color: #e1e2e6;
            &:hover {
                color: #1777ff;
                border-color: #e1e2e6;
            }
        }

        .ant-btn-default {
            color: #1777ff;
            border-color: currentColor;
        }

        .ant-btn-primary {
            background-color: #1777ff;
            border-color: #1777ff;
            color: #fff;
            &:hover {
                background-color: #0b66e6;
                border-color: #0b66e6;
                color: #fff;
            }
        }

        .ant-btn:last-child {
            margin-right: 0;
        }
    }
    .createBtn.ant-btn-primary {
        background-color: #3bc497;
        color: #ffffff;
        border-color: #3bc497;
    }

    .ant-btn-group {
        margin-left: 10px;
    }

    .download-btn {
        width: 60px;
        padding: 0;
        text-align: center;
        line-height: 26px;
        display: inline-flex;
        align-items: center;
        justify-content: center;

        .anticon svg {
            font-size: 16px;
        }
    }

    .ant-btn > .anticon + span,
    .ant-btn > span + .anticon {
        margin-left: 4px;
    }

    .ant-dropdown-trigger {
        padding: 3px 6px 5px 8px;
    }
`;

const TreeSelectRow = styled.div`
    text-align: left;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
`;

const Option = Select.Option;
const TreeNode = TreeSelect.TreeNode;
const { RangePicker } = DatePicker;
const monthFormat = 'YYYY-MM';
/**
 * @description 设置选择的筛选项名称
 * @param {string}name 键名(输入控件的key名称)
 * @param {string | string[]}names 输入控件选择的名称值
 * @param {React.MutableRefObject<{}>}downloadRef 下载的ref
 * @param len 下拉列表的长度
 */
const setSelectedFilterNames = (name, names, downloadRef) => {
    let nameKey = name.replace('Ids', 'Names'),
        nameValue = '全部';

    // 设置下载需要的选择的名称(单值)
    if (typeof names === 'string') {
        nameKey = `${name}Name`;
        nameValue = names;
    }

    // 设置下载需要的选择的名称数组
    if (names instanceof Array) {
        if (!nameKey.includes('Names')) {
            nameKey = `${name}Names`;
        }
        if (names.length) {
            nameValue = names.join(',');
        }
    }

    if (nameKey) {
        downloadRef.current = Object.assign({}, downloadRef.current, {
            [nameKey]: nameValue,
        });
    }
};

/**
 * @description:
 * @param {Array<FILTER_ITEM>} filterItems
 * @param {BtnGroupConfig} btnGroupConfig
 * @param {Function} onClick
 * @param {Function} onFilterChange
 * @param {Function} queryCallBack
 * @param {Function} resetCallBack
 * @return {*}
 */
const ListFilter = (props, ref) => {
    const {
        filterItems: filterItemsProps,
        filterValues,
        btnGroupConfig = {},
        onClick,
        onFilterChange,
        queryCallBack, // 查询回调
        resetCallBack,
    } = props;
    const [filterItems, setFilterItems] = useState(filterItemsProps);

    // 对下载的参数引用
    const downloadRef = useRef({});

    // 打开页面请求省市区数据
    useEffect(() => {
        window.onerror = function (errorMessage, scriptURI, lineNumber, columnNumber, error) {
            console.log('错误', errorMessage);
        };
        return () => resetQuery();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    useEffect(() => {
        setFilterItems(filterItemsProps);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [JSON.stringify(filterItemsProps)]);

    // 回显查询条件
    useEffect(() => {
        const paramsKey = keys(filterValues);
        if (filterValues) {
            filterItems &&
                filterItems.length > 0 &&
                filterItems.map((item) => {
                    if (paramsKey.includes(item.paramName)) {
                        // 获取接口数据方便回显
                        if (item.preLoad) {
                            handleVisibleChange(true, item);
                        }
                        // 初始值赋值
                        if (item.paramName === 'period') {
                            if (item.startDateName && item.endDateName) {
                                item[item.startDateName] = dayjs(filterValues[item.paramName])
                                    .startOf('month')
                                    .format('YYYY-MM-DD');
                                item[item.endDateName] = dayjs(filterValues[item.paramName])
                                    .endOf('month')
                                    .format('YYYY-MM-DD');
                            } else {
                                item.value = dayjs(filterValues[item.paramName]).format('YYYY-MM');
                            }
                        } else if (item.paramName === 'statPeriod') {
                            if (item.startDateName && item.endDateName) {
                                item[item.startDateName] = filterValues[item.startDateName];
                                item[item.endDateName] = filterValues[item.endDateName];
                            }
                        } else {
                            item.value = filterValues[item.paramName];
                        }
                    } else {
                        item.value = '';
                    }
                });
            setFilterItems(cloneDeep(filterItems));
            if (paramsKey && paramsKey.length > 0) {
                // 默认业务组件直接初始值查询 筛选组件不执行
                // handleQuery();
            }
        }
    }, [JSON.stringify(filterValues)]);

    // 显露重置筛选条件
    useImperativeHandle(ref, () => {
        return {
            resetQuery,
            params: () => {
                return filterItems;
            },
            handleSelectChange,
            handleQuery,
            setDownloadData,
        };
    });

    // 设置下载的数据
    const setDownloadData = (data = {}) => {
        Object.assign(downloadRef.current, data);
    };

    // 处理枚举值下拉菜单
    const handleVisibleChange = async (open, item) => {
        if (!open) {
            return;
        }
        let { apiName, params = {}, name, list, configId, configName, host } = item || {};
        let curList = [];
        if (open && name === FilterItems.SELECT) {
            curList = list;
        } else if (open && name === FilterItems.SELECT_FILTER) {
            const { code, data } = await request(apiName, params);
            if (code === 0 && configId) {
                curList = data
                    ?.filter((i) => !!i[configName])
                    ?.map((children) => ({
                        value: children[configId],
                        label: children[configName],
                    }));
            }
        } else if (open && name === FilterItems.SELECT_TREE) {
            const { code, data } = await request(apiName, params);
            if (code === 0) {
                curList = data;
            }
        } else if (open && name === FilterItems.SELECT_TREE_SINGLE) {
            const { code, data } = await request(apiName, params);
            if (code === 0) {
                // 省市筛选项只有地级市可选
                if (apiName === 'apiProvinceCityTree' && item?.onlyLeaf) {
                    curList = data.map((item) => ({ ...item, selectable: false }));
                } else {
                    curList = data;
                }
            }
        }
        filterItems.forEach((item) => {
            if (item.apiName === apiName) {
                item.list = curList;
                //如果没有下拉数据 当前筛选项值置空
                if (curList?.length === 0) {
                    item.value = null;
                }
            }
        });
        setFilterItems(cloneDeep(filterItems));
    };

    // 处理查询
    const handleQuery = (preItems, extraParams) => {
        let params = { current: 1 };
        let queryItems = filterItems;
        if (preItems && Array.isArray(preItems) && preItems.length > 0) {
            queryItems = preItems;
        }
        queryItems.forEach((item) => {
            if (item.name === FilterItems.RANGEPICKER || item.name === FilterItems.SWITCH_PICKER) {
                params[item.startDateName] = item[item.startDateName];
                params[item.endDateName] = item[item.endDateName];
            } else {
                params[item.paramName] = item.value;
            }
        });
        delete params.undefined;
        params = { ...params, ...extraParams };
        const queryProps = btnGroupConfig[ButtonType.QUERY];
        if (queryProps && queryProps.callback && queryProps.callback.onClick) {
            queryProps.callback && queryProps.callback.onClick(params);
            queryCallBack && queryCallBack();
        }
    };

    // 重置并查询
    const resetAndQuery = () => {
        resetCallBack && resetCallBack();
        resetQuery();
        handleQuery();
    };

    // 重置
    const resetQuery = () => {
        // 重置筛选项
        filterItems.forEach((item) => {
            item.value = item.defaultValue;
            if (item.name === FilterItems.RANGEPICKER && item.startDateName) {
                item[item.startDateName] = item.defaultValue[0] || '';
                item[item.endDateName] = item.defaultValue[1] || '';
            }
        });
        setFilterItems(cloneDeep(filterItems));
    };

    const getChildrenList = (
        dataList,
        id,
        propsId = 'id',
        labelInValue = false,
        labelFields = 'name',
    ) => {
        const childrenList = [];
        const forFn = (dataList) => {
            dataList &&
                dataList.length &&
                dataList.map((data) => {
                    if (String(data[propsId || 'id']).toString() === String(id).toString()) {
                        childrenList.push(data);
                    }
                    const checkList = data.children && data.children.length ? data.children : [];
                    forFn(checkList);
                });
        };
        forFn(dataList);
        return getCheckedKeysList(childrenList, propsId, labelInValue, labelFields);
    };

    const getCheckedKeysList = (dataList, propsId, labelInValue = false, labelFields = 'name') => {
        const checkedKeys = [];
        const forFn = (dataList) => {
            dataList.map((item) => {
                if (labelInValue) {
                    checkedKeys.push({ label: item[labelFields], value: item[propsId || 'id'] });
                } else {
                    checkedKeys.push(item[propsId || 'id']);
                }
                const checkList = item.children && item.children.length ? item.children : [];
                forFn(checkList);
            });
        };
        forFn(dataList);
        return checkedKeys;
    };

    const getChildrenListValue = (dataList, values, propsId, propsName) => {
        const childrenList = [];
        const forFn = (dataList = []) => {
            dataList.length &&
                dataList.map((data) => {
                    if (
                        values.some(
                            (value) =>
                                value === data.id ||
                                String(value) === String(data[propsId || 'id']),
                        )
                    ) {
                        childrenList.push(data);
                    }
                    const checkList = data.children && data.children.length ? data.children : [];
                    forFn(checkList);
                });
        };
        forFn(dataList);
        return getCheckedKeysListValue(childrenList, propsName);
    };

    const getCheckedKeysListValue = (dataList, propsName) => {
        const checkedKeys = [];
        const forFn = (dataList) => {
            dataList.map((item) => {
                checkedKeys.push(item[propsName || 'name'] || item.title);
            });
        };
        forFn(dataList);
        return checkedKeys;
    };

    // 渲染树的节点
    const renderTreeNodes = (data, keys) => {
        if (!(data && data.length)) {
            return;
        }

        const renderTitle = (item, keys) => {
            return <TreeSelectRow>{item[keys[1]]}</TreeSelectRow>;
        };

        return data.map((item) => (
            <TreeNode value={String(item[keys[0]])} title={renderTitle(item, keys)}>
                {item.children && item.children.length > 0 && renderTreeNodes(item.children, keys)}
            </TreeNode>
        ));
    };

    // 从目标数组中过滤掉 一组元素
    const filterArray = (oldArray, delArray, oldArrayKey, delArrayKey) => {
        const delMap = new Map();
        for (const item of delArray) {
            delMap.set(delArrayKey ? item[delArrayKey] : item, true);
        }
        const newArray = oldArray.filter(
            (item) => !delMap.get(oldArrayKey ? item[oldArrayKey] : item),
        );
        return newArray;
    };

    // 处理下拉框选择改变
    const handleSelectChange = (params, names) => {
        if (params) {
            let { name, value, item = {} } = params || {};
            // 多选的字段
            const multiSelectFields = [],
                multipleSelectFieldNames = [];
            filterItems.forEach((item) => {
                if (item.multiple) {
                    multiSelectFields.push(item.paramName);
                    multipleSelectFieldNames.push(item.label);
                }
            });
            const foundIndex = multiSelectFields.findIndex((item) => item === name);
            let resultValue = value;
            if (foundIndex !== -1 && Array.isArray(value)) {
                resultValue = value.filter((i) => i !== '').join(',');
            }

            item.value = resultValue;

            for (let filterItem of filterItems) {
                if (filterItem.paramName === name) {
                    filterItem.value = resultValue;
                }
                // 日期组件
                if (filterItem.startDateName === name) {
                    filterItem[filterItem.startDateName] = resultValue;
                }
                if (filterItem.endDateName === name) {
                    filterItem[filterItem.endDateName] = resultValue;
                }
            }

            //当筛选项中有片区的时候需要选择了子公司后再选择片区（集团版逻辑）
            const isPlus = UserInfoStore.isSingerPlus();
            if (isPlus) {
                const cidFilter = filterItems.filter((item) => item.paramName === 'cid');
                const cidValueList =
                    cidFilter && cidFilter[0]?.value.length > 0
                        ? cidFilter[0].value.split(',')
                        : [];
                const index = filterItems.findIndex((item) => item.paramName === 'area_id');
                if (cidFilter?.length > 0 && cidValueList?.length === 1) {
                    if (index >= 0) {
                        filterItems[index].disabled = false;
                        filterItems[index].params = { cid: Number(cidFilter[0].value) };
                    }
                } else {
                    if (index >= 0) {
                        filterItems[index].disabled = true;
                        filterItems[index].params = { cid: '' };
                        filterItems[index].value = '';
                    }
                }
            }

            // TODO 条件改变未进行搜索时  下载参数已经是变更过的值了  bug
            if (names || names === '') {
                setSelectedFilterNames(name, names, downloadRef);
            }
            setFilterItems(cloneDeep(filterItems));
        }
    };

    const filterTreeNode = (inputValue, treeNode) => {
        return treeNode.title?.props?.children?.indexOf(inputValue) > -1;
    };

    const items = {
        [FilterItems.INPUT]: (props) => (
            <FilterItem
                label={props.label}
                value={props.value}
                content={
                    <Input
                        allowClear
                        type={props.type ? props.type : 'input'}
                        maxLength={props.maxLength || 500}
                        placeholder={props.placeholder}
                        // onPressEnter={() => handleQuery()}
                        onChange={(e) =>
                            handleSelectChange(
                                {
                                    name: props.paramName,
                                    value: e.target.value.trim(),
                                    item: props,
                                },
                                e.target.value,
                            )
                        }
                    />
                }
            />
        ),
        [FilterItems.SELECT]: (props) => (
            <FilterItem
                label={props.label}
                value={
                    props.multiple
                        ? `${props.value}`.split(',').filter((item) => item !== '')
                        : props.value
                }
                maxTagTextSize={props.label.length > 5 ? 2 : 3}
                type={FilterType[props.multiple ? 'MSELECT' : 'SSELECT']}
                content={
                    <Select
                        allowClear
                        showSearch
                        notFoundContent={null}
                        {...(props.multiple ? { mode: 'multiple' } : {})}
                        optionFilterProp='children'
                        placeholder={props.placeholder}
                        suffixIcon={
                            <IconFont type='icon-xiala-center' style={{ fontSize: '20px' }} />
                        }
                        getPopupContainer={(triggerNode) =>
                            props.pageScroll ? triggerNode.parentNode : document.body
                        }
                        filterOption={(
                            input,
                            option, // option.label ||
                        ) => option.value?.toLowerCase?.()?.indexOf(input.toLowerCase()) >= 0}
                        onChange={(value, options) => {
                            handleSelectChange({
                                name: props.paramName,
                                value: value,
                                item: props,
                            });
                            onFilterChange &&
                                onFilterChange({
                                    name: props.paramName,
                                    value,
                                });
                        }}
                        onDropdownVisibleChange={(open) => handleVisibleChange(open, props)}
                    >
                        {props.list &&
                            props.list?.length > 0 &&
                            props.list?.map((item, index) => (
                                <Option value={item?.value && String(item?.value)}>
                                    {item?.label}
                                </Option>
                            ))}
                    </Select>
                }
            />
        ),
        [FilterItems.SELECT_FILTER]: (props) => (
            <FilterItem
                label={props.label}
                value={
                    props.multiple
                        ? props.value.split(',').filter((item) => item !== '')
                        : props.value
                }
                maxTagTextSize={props.label.length > 5 ? 2 : 3}
                type={FilterType[props.multiple ? 'MSELECT' : 'SSELECT']}
                content={
                    <Select
                        allowClear
                        showSearch
                        notFoundContent={null}
                        {...(props.multiple ? { mode: 'multiple' } : {})}
                        optionFilterProp='label'
                        placeholder={props.placeholder}
                        optionLabelProp='label'
                        suffixIcon={
                            <IconFont type='icon-xiala-center' style={{ fontSize: '20px' }} />
                        }
                        filterOption={(input, option) =>
                            option?.children?.toLowerCase()?.includes(input.toLowerCase())
                        }
                        onDropdownVisibleChange={(open) => handleVisibleChange(open, props)}
                        onChange={(value, options) => {
                            handleSelectChange({
                                name: props.paramName,
                                value: value || '',
                                item: props,
                            });
                            onFilterChange &&
                                onFilterChange({
                                    name: props.paramName,
                                    value,
                                });
                        }}
                        onClear={() => {
                            handleSelectChange({
                                name: props.paramName,
                                value: '',
                                item: props,
                            });
                        }}
                    >
                        {props.list &&
                            props.list.length > 0 &&
                            props.list.map((item, index) => (
                                <Option
                                    label={item.label === undefined ? item : item.label}
                                    value={item.value === undefined ? item : String(item.value)}
                                    key={`${props.paramName}${index}`}
                                >
                                    {item.label || item}
                                </Option>
                            ))}
                    </Select>
                }
            />
        ),
        [FilterItems.SELECT_TREE]: (props) => (
            <FilterItem
                type={FilterType.MSELECT}
                label={props.label}
                value={
                    props.multiple
                        ? props.value.split(',').filter((item) => item !== '')
                        : props.value
                }
                disabled={props.disabled}
                content={
                    <TreeSelect
                        type='TreeSelect'
                        allowClear
                        autoClearSearchValue
                        treeCheckable
                        treeCheckStrictly
                        treeDefaultExpandAll
                        placeholder={props.placeholder}
                        suffixIcon={
                            <IconFont type='icon-xiala-center' style={{ fontSize: '20px' }} />
                        }
                        filterTreeNode={filterTreeNode}
                        onChange={(value, options, _, extra) => {
                            const { triggerValue, checked } = extra || {};
                            let list = [];
                            const prePropsValue =
                                typeof props.value === 'string' && props.value !== ''
                                    ? `${props.value}`.split(',').map(Number)
                                    : [];
                            if (checked) {
                                list = prePropsValue.concat(
                                    getChildrenList(
                                        props.list,
                                        triggerValue,
                                        props.configId,
                                        false,
                                        props.configName,
                                    ),
                                );
                            } else {
                                list = triggerValue
                                    ? filterArray(
                                          prePropsValue,
                                          getChildrenList(
                                              props.list,
                                              triggerValue,
                                              props.configId,
                                              false,
                                              props.configName,
                                          ),
                                      )
                                    : [];
                            }
                            list = Array.from(new Set(list));
                            handleSelectChange(
                                { name: props.paramName, value: list, item: props },
                                getChildrenListValue(props.list, list),
                            );
                        }}
                        onDropdownVisibleChange={(open) => handleVisibleChange(open, props)}
                    >
                        {renderTreeNodes(props.list, [props.configId, props.configName])}
                    </TreeSelect>
                }
            />
        ),
        [FilterItems.SELECT_TREE_SINGLE]: (props) => (
            <FilterItem
                label={props.label}
                value={props.value}
                type={1}
                content={
                    <TreeSelect
                        showSearch
                        allowClear
                        notFoundContent={null}
                        placeholder={props.placeholder}
                        treeDefaultExpandAll
                        treeData={props.list}
                        fieldNames={{ label: 'name', value: 'id', children: 'children' }}
                        onDropdownVisibleChange={(open) => handleVisibleChange(open, props)}
                        filterTreeNode={(input, option) => {
                            const filterResult = (option?.name).indexOf(`${input}`) >= 0;
                            return filterResult;
                        }}
                        onChange={(value, options) => {
                            handleSelectChange({
                                name: props.paramName,
                                value: value || '',
                                item: props,
                            });
                            onFilterChange &&
                                onFilterChange({
                                    name: props.paramName,
                                    value,
                                });
                        }}
                    />
                }
            />
        ),
        [FilterItems.RANGEPICKER]: (props) => (
            <FilterItem
                label={props.label}
                value={
                    props[props.startDateName]
                        ? [dayjs(props[props.startDateName]), dayjs(props[props.endDateName])]
                        : null
                }
                width={320}
                content={
                    <RangePicker
                        allowClear
                        placeholder={props.placeholder || ['开始日期', '结束日期']}
                        separator={'⇀'}
                        suffixIcon={<IconFont type='iconcalendar' style={{ fontSize: '12px' }} />}
                        presets={[
                            {
                                label: <Tag color='blue'>今天</Tag>,
                                value: [dayjs(), dayjs()],
                            },
                            {
                                label: <Tag color='blue'>本月</Tag>,
                                value: [dayjs().startOf('month'), dayjs().endOf('month')],
                            },
                            {
                                label: <Tag color='blue'>上月</Tag>,
                                value: [
                                    dayjs().subtract(1, 'months').startOf('month'),
                                    dayjs().subtract(1, 'months').endOf('month'),
                                ],
                            },
                            {
                                label: <Tag color='blue'>近2个月</Tag>,
                                value: [
                                    dayjs().subtract(1, 'months').startOf('month'),
                                    dayjs().endOf('month'),
                                ],
                            },
                            {
                                label: <Tag color='blue'>近3个月</Tag>,
                                value: [
                                    dayjs().subtract(2, 'months').startOf('month'),
                                    dayjs().endOf('month'),
                                ],
                            },
                            {
                                label: <Tag color='blue'>近6个月</Tag>,
                                value: [
                                    dayjs().subtract(5, 'months').startOf('month'),
                                    dayjs().endOf('month'),
                                ],
                            },
                        ]}
                        onChange={(date, dateString) => {
                            handleSelectChange({
                                name: props.startDateName,
                                value: (dateString && dateString.length > 0 && dateString[0]) || '',
                                item: props,
                            });
                            handleSelectChange({
                                name: props.endDateName,
                                value: (dateString && dateString.length > 0 && dateString[1]) || '',
                                item: props,
                            });
                        }}
                    />
                }
            />
        ),
        [FilterItems.DATEPICKER]: (props) => (
            <FilterItem
                label={props.label}
                value={props.value ? dayjs(props.value) : ''}
                width={200}
                content={
                    <DatePicker
                        allowClear
                        format='YYYY-MM-DD'
                        placeholder={props.placeholder || '选择日期'}
                        picker={props.picker || undefined}
                        suffixIcon={<IconFont type='iconcalendar' style={{ fontSize: '12px' }} />}
                        onChange={(date, dateString) => {
                            handleSelectChange({
                                name: props.paramName,
                                value: dateString,
                                item: props,
                            });
                        }}
                    />
                }
            />
        ),
        [FilterItems.MONTHPICKER]: (props) => (
            <FilterItem
                label={props.label}
                value={props.value ? dayjs(props.value, monthFormat) : ''}
                width={200}
                content={
                    <DatePicker
                        allowClear
                        format={monthFormat}
                        picker='month'
                        placeholder={props.placeholder || '选择日期'}
                        suffixIcon={<IconFont type='iconcalendar' style={{ fontSize: '12px' }} />}
                        onChange={(date, dateString) => {
                            handleSelectChange({
                                name: props.paramName,
                                value: dateString,
                                item: props,
                            });
                        }}
                    />
                }
            />
        ),
    };

    const buttons = {
        [ButtonType.QUERY]: (
            <Button type='primary' key='query' onClick={() => handleQuery()}>
                查询
            </Button>
        ),
        [ButtonType.RESET]: (
            <Button key='reset' onClick={resetAndQuery}>
                重置
            </Button>
        ),
    };

    const btns = [];

    for (let btnKey in btnGroupConfig) {
        const btnConfig = btnGroupConfig[btnKey];

        if (btnConfig && btnConfig.component) {
            btnConfig.auth && btns.push(btnConfig.component);
        } else {
            const button = buttons[btnKey];

            if (button && btnConfig.auth) {
                btns.push(button);
            }
        }
    }

    const buttonGroup = btns;

    return (
        <Container id='listFilter'>
            <FilterLayout
                filterItems={filterItems.map((i) => ({
                    ...i,
                    component: items[i.name],
                }))}
                buttonGroup={
                    <ButtonGroup>
                        <div className='buttons'>{buttonGroup}</div>
                    </ButtonGroup>
                }
            />
        </Container>
    );
};
export default observer(ListFilter, { forwardRef: true });
