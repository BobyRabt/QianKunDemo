import React, { useState } from 'react';
import styled from 'styled-components';
import { FilterMode } from '@/constants/filterConstants';

const Container = styled.div`
    width: 100%;
    overflow: visible;

    .selected-values {
        clear: both;
        color: #1a1c29;
        font-size: 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        text-align: left;
    }
`;

const DefaultRow = styled.div`
    display: flex;
    flex-wrap: wrap;
    .toggle-expand {
        color: #334286;
        float: left;
        margin-left: 10px;
        line-height: 26px;
        font-size: 12px;
    }
`;

const AdvancedRow = styled.div`
    margin-top: 12px;
`;

const FlowLayout = styled.div`
    .toggle-expand {
        color: #334286;
        float: left;
        margin-top: 5px;
        font-size: 12px;
    }

    .shrink {
        float: left;
        height: 26px;
        // overflow: hidden !important;
    }
`;

const Item = styled.div`
    float: left;
`;

const BtnGroupWrapper = styled.div`
    float: right;
`;

export default (props) => {
    const {
        filterItems,
        buttonGroup,
        layout = 'flow',
        showSelectedValue = false,
        filterValues = null,
        filterParamNames = null,
    } = props;
    // 是否展开
    const [expanded, setExpanded] = useState(true);
    const [computedWidth, setComputedWidth] = React.useState(100);
    const needComputedEl = React.createRef();
    const canShowSelectedValue = showSelectedValue && filterValues && !expanded;

    const selectedValues = React.useMemo(() => {
        if (canShowSelectedValue && filterItems) {
            return filterItems
                .map((item) => {
                    const key = item.value || '';
                    const value = filterValues[key];
                    if (value === undefined || value === '') {
                        return null;
                    }
                    const realKey = key.replace(/Id(s)$/, 'Name$1') || '';
                    let names =
                        filterParamNames[
                            realKey.endsWith('Name') || realKey.endsWith('Names')
                                ? realKey
                                : item.isMultiple
                                  ? `${realKey}Names`
                                  : `${realKey}Name`
                        ];
                    const result = {
                        name: item.label,
                    };
                    if (names) {
                        result.value = names;
                        return result;
                    }
                    names = [];
                    const values = value && value.split(',');
                    values &&
                        values.length &&
                        values.forEach((i) => {
                            if (item.list && item.list.length) {
                                const foundItem = item.list.find((j) =>
                                    [`${j.id}`, `${j.value}`].includes(`${i}`),
                                );
                                const foundName = (foundItem && foundItem.name) || '';

                                if (foundName) {
                                    names.push(foundName);
                                }
                            }
                        });

                    if (
                        realKey === 'billOriginStr' ||
                        (realKey === 'contractName' && values.length)
                    ) {
                        names.push(values);
                    }
                    result.value = names;
                    return result;
                })
                .filter(Boolean);
        }
        return null;
    }, [canShowSelectedValue, JSON.stringify(filterValues), JSON.stringify(filterParamNames)]);

    // 不使用浮动来控制收起筛选项的显示 根据父组件的宽度来控制显示
    const [filterWidth, setFilterWidth] = useState(window.innerWidth - 400);
    React.useEffect(() => {
        if (layout === 'flow' && !expanded) {
            const resizeObserver = new ResizeObserver((entries) => {
                if (
                    entries &&
                    entries[0].contentRect.width &&
                    !isNaN(entries[0].contentRect.width)
                ) {
                    setFilterWidth(entries[0].contentRect.width);
                }
            });
            resizeObserver.observe(document.querySelector('.shrink'));
            resizeObserver.unobserve(document.querySelector('.shrink'));
        }
    }, []);

    const renderFilter = () => {
        // 默认列表
        const defaultList = filterItems.filter((item) => item.mode === FilterMode.DEFAULT);
        const nodeList = [];
        // 根据filterWidth计算可展示多少个筛选项单位
        let cellNum = filterWidth / 230;
        if (defaultList && defaultList.length > 0) {
            for (const defaultIndex in defaultList) {
                const defaultItem = defaultList[defaultIndex];
                // 减掉的宽度230px
                let subFactor = 1;
                // 展开则显示全部
                if (expanded) {
                    !defaultItem.hide &&
                        nodeList.push(
                            <Item key={defaultItem.label || `default${defaultIndex}`}>
                                {defaultItem && typeof defaultItem.component === 'function'
                                    ? defaultItem.component(defaultItem)
                                    : defaultItem.component}
                            </Item>,
                        );
                } else {
                    // 如果存在要展开的搜索项为hidden 则跳过
                    if (defaultItem.isHidden || defaultItem.hide) {
                        continue;
                    }
                    // 日期范围选择,如果需要时分秒,宽度超过300px,需要重新分配空间
                    // 参考库存查询=>实时库存
                    if (
                        [FilterItems.DATE_PICKER].includes(defaultItem.name) &&
                        defaultItem.width &&
                        defaultItem.width > 300
                    ) {
                        subFactor = 1;
                    }
                    // 减去当前cell所需减去的因子 floor向下取整
                    cellNum = cellNum - subFactor;
                    let flag = isCeil ? Math.ceil(cellNum) > 0 : Math.floor(cellNum) > 0;
                    if (flag || nodeList.length === 0) {
                        nodeList.push(
                            <Item key={defaultItem.label || `default${defaultIndex}`}>
                                {defaultItem && typeof defaultItem.component === 'function'
                                    ? defaultItem.component(defaultItem)
                                    : defaultItem.component}
                            </Item>,
                        );
                    } else {
                        break;
                    }
                }
            }
        }
        return nodeList;
    };

    React.useEffect(() => {
        renderFilter();
    }, [filterWidth]);

    const renderFlowLayout = () => {
        // const expandText = expanded ? '点击收起' : '更多选项';
        return (
            <FlowLayout>
                <DefaultRow
                    className={expanded ? '' : 'shrink'}
                    style={
                        expanded
                            ? {}
                            : {
                                  width: `calc(100% - ${computedWidth + 10}px)`,
                                  maxWidth: `calc(100% - ${computedWidth + 10}px)`,
                              }
                    }
                >
                    {renderFilter()}

                    <div style={{ flex: 1 }} />
                    <BtnGroupWrapper>{buttonGroup}</BtnGroupWrapper>
                </DefaultRow>

                {/* <div
                    ref={needComputedEl}
                    style={{
                        overflow: expanded ? 'unset' : 'hidden',
                        float: 'right',
                        display: 'flex',
                    }}
                >
                    <BtnGroupWrapper>{buttonGroup}</BtnGroupWrapper>
                </div> */}
            </FlowLayout>
        );
    };

    React.useEffect(() => {
        if (layout === 'flow' && needComputedEl && needComputedEl.current) {
            // 计算按钮宽度
            const el = needComputedEl.current;
            setComputedWidth(el.offsetWidth);
        }
    }, [buttonGroup]);

    const renderStackLayout = (filterItems) => {
        // 默认列表
        const defaultList =
            filterItems && filterItems.filter((item) => item.mode === FilterMode.DEFAULT);
        // 高级列表
        const advancedList =
            filterItems && filterItems.filter((item) => item.mode === FilterMode.ADVANCED);
        const expandText = expanded ? '点击收起' : '更多选项';

        return (
            <>
                <DefaultRow className={expanded ? 'clearfix' : ''}>
                    {defaultList &&
                        defaultList.length > 0 &&
                        defaultList.map((defaultItem, defaultIndex) => {
                            return (
                                <Item key={defaultItem.label || `default${defaultIndex}`}>
                                    {defaultItem && typeof defaultItem.component === 'function'
                                        ? defaultItem.component(defaultItem)
                                        : defaultItem.component}
                                </Item>
                            );
                        })}
                </DefaultRow>

                <AdvancedRow style={{ display: expanded ? 'block' : 'none' }}>
                    {advancedList &&
                        advancedList.length > 0 &&
                        advancedList.map((advancedItem, advancedIndex) => {
                            return (
                                <>
                                    {!advancedItem.hide && (
                                        <Item
                                            key={advancedItem.label || `advanced${advancedIndex}`}
                                        >
                                            {advancedItem &&
                                            typeof advancedItem.component === 'function'
                                                ? advancedItem.component(advancedItem)
                                                : advancedItem.component}
                                        </Item>
                                    )}
                                </>
                            );
                        })}
                </AdvancedRow>

                <BtnGroupWrapper>{buttonGroup}</BtnGroupWrapper>
            </>
        );
    };

    const renderFilterItems = (filterItems) => {
        return (
            <>
                {layout === 'flow' && renderFlowLayout()}

                {layout === 'stack' && renderStackLayout(filterItems)}
            </>
        );
    };
    return (
        <Container>
            {renderFilterItems(filterItems)}
            {showSelectedValue &&
            selectedValues &&
            selectedValues.length > 0 &&
            selectedValues.filter(
                (selectedValue) => selectedValue.value && selectedValue.value.length,
            ).length ? (
                <div className='selected-values'>
                    您已选:{' '}
                    {selectedValues
                        .map((selectedValue) => {
                            const { name, value } = selectedValue;
                            const valueStr = value.toString();

                            if (valueStr) {
                                return `${name}: ${value.toString()}`;
                            }
                            return false;
                        })
                        .filter(Boolean)
                        .join(';')}
                </div>
            ) : null}
        </Container>
    );
};
