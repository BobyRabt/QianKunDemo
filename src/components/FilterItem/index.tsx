import { findFromTree, findLabelsFromTree } from '@/utils/utils';
import cn from 'classnames';
import $ from 'jquery';
import 'jquery.actual';
import React, {
    forwardRef,
    isValidElement,
    ReactNode,
    useEffect,
    useImperativeHandle,
    useMemo,
    useRef,
    useState,
} from 'react';
import styles from './index.less';

export enum FilterType {
    MSELECT,
    SSELECT,
    CSELECT,
}

type Props = {
    required?: boolean;
    highLight?: boolean;
    type?: FilterType;
    disabled?: boolean;
    labelInValue?: boolean;
    label: string | ReactNode;
    content?: ReactNode | Function;
    afterIcon?: ReactNode;
    cusStyle?: DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
    value?: any; // Form表单
    onChange?: Function; // Form表单
    doNotNeedParse?: boolean; //是否不需要格式化label
    width?: number | string; // 宽度
    maxTagTextSize?: number; // 多选标签展示的豆腐块内最大字符数
    autoTag?: boolean; // 是否自动收起展开多选值
    normalHeight?: string; // 默认展示高度  不传就是26px 可传alignItems
    onBlur?: Function;
    maxTagNum?: number | 'responsive'; // 最多显示多少个 tag
    hasSelectAll?: boolean; // 下拉框是否有'全部'选项
    className?: string;
};

const getLabels = (stateLabels, value, labelInValue) => {
    return labelInValue
        ? (Array.isArray(value) ? value : [value || '']).map((_) => _.label)
        : stateLabels;
};

const transformItemToText = (item) => {
    return isValidElement(item) ? <>{item};</> : `${item};`;
};

export default forwardRef(
    (
        {
            required = false,
            type,
            label,
            labelInValue,
            disabled = false,
            content,
            afterIcon,
            cusStyle,
            value,
            onChange,
            doNotNeedParse = false,
            highLight = false,
            width = 240,
            maxTagTextSize = 3,
            autoTag = true,
            normalHeight = 'center',
            maxTagNum = 1,
            onBlur = () => {},
            hasSelectAll = false,
            className,
        }: Props,
        ref: any,
    ) => {
        const [showLabel, setShowLabel] = useState(true);
        // 多选选择 鼠标滑过显示已选择值
        const [showValues, setShowValues] = useState(false);
        const [alignItems, setAlignItems] = useState(normalHeight);
        const [stateValue, setStateValue] = useState(value);
        const [stateLabels, setStateLabels] = useState([]);
        let initStateLabels: any[] = [];
        const [maxTagTextLength, setMaxTagTextLength] = useState(maxTagTextSize);
        const [maxTagCount, setMaxTagCount] = useState(maxTagNum);
        const containerRef = useRef();

        useImperativeHandle(ref, () => ({
            onFocus: () => {
                setAlignItems('flex-start');
                setShowLabel(false);
            },
            onBlur: () => {
                setAlignItems('center');
                setShowLabel(true);
                // setLeft();
            },
            onChange: (value, labels) => {
                setStateValue(value);
                setStateLabels(labels);
            },
        }));

        useEffect(() => {
            const labelDom = $(containerRef.current).find(
                `.${styles.comLabel}[data-label='${label}']`,
            );
            const left = $(labelDom).actual('width', { clone: true }) + 16;
            // 单选
            $(labelDom)
                .parent()
                .find('.ant-select-single .ant-select-selector')
                .first()
                .css({
                    paddingLeft: `${left}px`,
                })
                .find('.ant-select-selection-search')
                .css({
                    left: 'auto',
                });
            // $(labelDom)
            //     .parent()
            //     .find('.ant-select-single .ant-select-selector')
            //     .first()
            //     .find('.ant-select-selection-search')
            //     .first()
            //     .css({
            //         left: `${left}px`,
            //     });
            $(labelDom)
                .parent()
                .find('.ant-cascader-picker')
                .first()
                .css({
                    paddingLeft: `${left}px`,
                })
                .find('.ant-cascader-picker-label')
                .first()
                .css({
                    left: `${left}px`,
                    width: `calc(100% - ${left}px)`,
                    paddingLeft: 0,
                });
            // 自定义的豆腐块
            $(labelDom)
                .parent()
                .find('.custom')
                .first()
                .css({
                    paddingLeft: `${left}px`,
                });
            $(labelDom)
                .parent()
                .find(`.${styles.coverWrapper} .ant-select-multiple .ant-select-selector`)
                .first().prepend(`<div className=${
                styles.comLabel
            } style='margin-left:4px;margin-right:6px;white-space: nowrap;line-height: 20px;color: #414555;'>
                <span className=${styles.must} style='color:red;'>${
                required ? '*' : ''
            }</span>${formatterLabel()}</div>`);
        }, [content.type.name]);

        const stateValueStr = useMemo(() => {
            try {
                return JSON.stringify(stateValue);
            } catch (error) {
                return stateValue;
            }
        }, [stateValue]);

        useEffect(() => {
            const labelDom = $(containerRef.current).find(
                `.${styles.comLabel}[data-label='${label}']`,
            );

            const $label = labelDom.parent().find('.ant-cascader-picker-label').first();

            if (!$label?.length) {
                return;
            }
            const labelP = $label?.parent();

            labelP.removeAttr('title').attr('title', $label.text());
        }, [stateValueStr]);

        // 柯里化
        // const withData = () => {
        //     return (fieldElement) => {
        //         return React.cloneElement(fieldElement, {
        //             value,
        //             onChange,
        //         });
        //     };
        // };
        const withData = (fieldElement) => {
            // Select 数据回显获取Label
            if (stateValue && Array.isArray(stateValue) && stateValue.length) {
                switch (fieldElement.type.name) {
                    case 'TreeSelect': {
                        // 非labelInValue的值处理
                        if (!stateValue[0].hasOwnProperty('label')) {
                            const { treeData } = fieldElement.props;
                            const labels = [];
                            stateValue.forEach((item) => {
                                labels.push(findFromTree(treeData, item));
                            });
                            initStateLabels = labels;
                        }
                        break;
                    }
                    case 'Select': {
                        if (!stateValue[0].hasOwnProperty('label')) {
                            const { options } = fieldElement.props;
                            const labels = [];
                            if (
                                stateValue &&
                                Array.isArray(stateValue) &&
                                options &&
                                options.length
                            ) {
                                stateValue.forEach((item) => {
                                    const foundItem =
                                        options.find((option) => option.value === item) || {};
                                    foundItem.label && labels.push(foundItem.label);
                                });
                                initStateLabels = labels;
                            }
                        } else {
                            const labels = [];
                            if (stateValue && Array.isArray(stateValue)) {
                                stateValue.forEach((item) => {
                                    item.label && labels.push(item.label);
                                });
                                initStateLabels = labels;
                            }
                            initStateLabels = labels;
                        }
                        break;
                    }
                    default: {
                        const { treeData } = fieldElement.props || {};
                        const labels: any[] = [];
                        if (
                            treeData &&
                            treeData.length &&
                            !stateValue[0]?.hasOwnProperty('label')
                        ) {
                            initStateLabels = findLabelsFromTree(treeData, stateValue, 'title');
                            break;
                        }
                        if (
                            stateValue[0] &&
                            stateValue[0].hasOwnProperty &&
                            stateValue[0].hasOwnProperty('label')
                        ) {
                            stateValue.forEach((i) => labels.push(i.label));
                            initStateLabels = labels;
                            break;
                        }
                        break;
                    }
                }
            }
            // 处理初始化有value但是label无法展示的问题
            if (
                Array.isArray(stateLabels) &&
                !stateLabels.length &&
                stateValue &&
                stateValue.length &&
                !stateValue[0]?.hasOwnProperty('label') &&
                Array.isArray(stateValue)
            ) {
                stateValue.filter((i) => i);
                const { treeData, options, children } = fieldElement.props || {};
                if (treeData && treeData.length) {
                    initStateLabels = findLabelsFromTree(treeData, stateValue, '');
                }
                if (options && options.length) {
                    initStateLabels = findLabelsFromTree(options, stateValue, '');
                }
                if (children && children.length) {
                    const list: any[] = [];
                    children.forEach((i) =>
                        list.push({ label: i?.props?.children, value: i?.props?.value }),
                    );
                    initStateLabels = findLabelsFromTree(list, stateValue, '');
                }
            }
            const selfOnChange = (value, options, extra) => {
                if (hasSelectAll && Array.isArray(value) && value.length > 1) {
                    const len = value.length;
                    const lastValue = value[len - 1];
                    const index = value.indexOf('');
                    if (lastValue === '') {
                        value = [];
                        options = [];
                    } else if (index !== -1) {
                        value.splice(index, 1);
                        options.splice(index, 1);
                    }
                }
                let result = value && value.target ? value.target.value : value;
                let labels = value && value.target ? value.target.value : options;

                if (labels && labels.length) {
                    if (
                        labels[0] &&
                        labels[0].hasOwnProperty &&
                        labels[0].hasOwnProperty('children')
                    ) {
                        labels =
                            labels.length > 1
                                ? labels.filter((item) => item.value).map((item) => item.children)
                                : labels.map((item) => item.children);
                    }

                    if (
                        labels[0] &&
                        labels[0].hasOwnProperty &&
                        labels[0].hasOwnProperty('label')
                    ) {
                        labels = labels.map((item) => item.label);
                    }
                }
                // 调用子组件中自身的onChange
                if (fieldElement.props.onChange) {
                    const selfResult = fieldElement.props.onChange(value, options, label, extra);
                    // 当有最大限制maxTagCount，截取options
                    if (
                        selfResult &&
                        selfResult.hasOwnProperty('value') &&
                        selfResult.hasOwnProperty('options')
                    ) {
                        result = selfResult.value;
                        labels = selfResult.options.map((item) => item);
                    } else {
                        if (selfResult !== undefined) {
                            result = selfResult;
                        }
                    }
                }
                if (labels && labels[0] && Object.keys(labels[0]).length === 0) {
                    labels = value.map((item) => item.label);
                }
                setStateValue(result);
                setStateLabels(labels);
                if (value && value.target) {
                    value.target.value = result;
                }
                onChange && onChange(value?.target ? value : result, options, label, extra);
            };
            if (FilterType.MSELECT === type) {
                if (!autoTag) {
                    return React.cloneElement(fieldElement, {
                        disabled,
                        value: stateValue,
                        maxTagTextLength: undefined,
                        onChange: selfOnChange,
                        onFocus: () => {
                            setAlignItems('flex-start');
                        },
                        onBlur: () => {
                            setAlignItems('normal');
                        },
                    });
                } else {
                    return React.cloneElement(fieldElement, {
                        disabled,
                        value: stateValue,
                        onChange: selfOnChange,
                        maxTagCount: maxTagCount,
                        maxTagTextLength,
                        onFocus: () => {
                            setMaxTagCount(undefined);
                            setMaxTagTextLength(undefined);
                            setAlignItems('flex-start');
                            setShowLabel(false);
                            setShowValues(false);
                        },
                        onBlur: () => {
                            setMaxTagCount(maxTagNum);
                            setMaxTagTextLength(maxTagTextSize);
                            setAlignItems('center');
                            setShowLabel(true);
                        },
                        onMouseEnter: () => {
                            // focus情况下不触发
                            if (showLabel) {
                                setShowValues(true);
                            }
                        },
                        onMouseLeave: () => {
                            if (fieldElement.props?.type !== 'TreeSelect') {
                                setShowValues(false);
                            }
                        },
                    });
                }
            } else {
                return React.cloneElement(fieldElement, {
                    disabled,
                    value: stateValue,
                    onChange: selfOnChange,
                    onBlur: (e) => {
                        onBlur && onBlur(e);
                    },
                });
            }
        };

        const withProps = (fieldElement) => {
            return React.cloneElement(fieldElement, {
                disabled,
            });
        };
        useEffect(() => {
            setStateValue(value);
        }, [value]);

        const formatterLabel = () => {
            if (doNotNeedParse) {
                return label;
            } else {
                return label ? `${label}:` : '';
            }
        };

        const realLables = getLabels(
            stateLabels?.length ? stateLabels : initStateLabels,
            value,
            labelInValue,
        );

        return (
            <div
                disabled={disabled}
                className={cn(styles.wrapper, 'wrapperForm', className, {
                    [styles.highLight]: highLight,
                })}
                style={{
                    ...(type === FilterType.MSELECT ? { border: 'none' } : {}),
                    width,
                    ...cusStyle,
                }}
                cushover={alignItems}
                ref={containerRef}
            >
                {/* label展示 */}
                {type === FilterType.SSELECT ? (
                    <p className={styles.comLabel} data-label={label}>
                        <span className={styles.must}>{required ? '*' : ''}</span>
                        {formatterLabel()}
                    </p>
                ) : type === FilterType.MSELECT ? (
                    <p className={styles.comLabel} data-label={label}></p>
                ) : type === FilterType.CSELECT ? (
                    <p className={styles.iconLabel}>{withProps(label)}</p>
                ) : (
                    <div>
                        {showLabel && (
                            <div className={styles.label} data-label={label}>
                                <span className={styles.must}>{required ? '*' : ''}</span>
                                {formatterLabel()}
                            </div>
                        )}
                        <p className={styles.comLabel} data-label={label}>
                            {!showLabel && (
                                <span className={styles.must}>{required ? '*' : ''}</span>
                            )}
                            {!showLabel ? formatterLabel() : ''}
                        </p>
                    </div>
                )}
                {/* 中间自定义组件 */}
                {type === FilterType.MSELECT ? (
                    <div className={styles.coverWrapper}>{withData(content)}</div>
                ) : (
                    withData(content)
                )}
                {/* 尾部自定义组件 */}
                {afterIcon && <div className={styles.afterIcon}>{withProps(afterIcon)}</div>}

                {showValues &&
                    Array.isArray(stateValue) &&
                    stateLabels &&
                    stateLabels.length > 0 &&
                    stateValue.length > 0 &&
                    stateValue[0] && (
                        <div className={styles.multipleSelectHoverValues}>
                            {realLables?.length
                                ? realLables.map((item) =>
                                      item ? (
                                          Array.isArray(item) ? (
                                              <span className={styles.valueSpan} key={`${item[0]}`}>
                                                  {transformItemToText(item[0])}
                                              </span>
                                          ) : (
                                              <span className={styles.valueSpan} key={`${item}`}>
                                                  {transformItemToText(item)}
                                              </span>
                                          )
                                      ) : null,
                                  )
                                : initStateLabels.map((item) =>
                                      item ? (
                                          <span className={styles.valueSpan} key={`${item}`}>
                                              {transformItemToText(item)}
                                          </span>
                                      ) : null,
                                  )}
                        </div>
                    )}
            </div>
        );
    },
);
