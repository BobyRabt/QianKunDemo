import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Table, Tooltip } from 'antd';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useCallback, useEffect, useMemo } from 'react';
import { Resizable } from 'react-resizable';
import styles from './index.less';
import rebateImplementAnalyseStore from './store/rebateImplementAnalyseStore';

const RebateImplementAnalyse = observer(() => {
    const store = useLocalObservable(() => new rebateImplementAnalyseStore());
    const filterItems = cloneDeep(FILTER_ARR.rebateImplementAnalyse);
    const { listLoading, queryParams, pageData } = store;
    const { current, pageSize, total } = queryParams;

    useEffect(() => {
        store.fetchListData();
    }, []);

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    store.setQueryParams({ ...params });
                },
            },
            auth: true,
        },
        [ButtonType.RESET]: {
            auth: true,
        },
    };

    const columns = useMemo(() => {
        return [
            {
                title: '序号',
                dataIndex: 'unusualOrder',
                key: 'unusualOrder',
                fixed: true,
                width: 50,
                render: (text: any, record: any, index: number) => {
                    return text || '-';
                },
                onCell: (record) => {
                    if (!record.rowSpan) {
                        return {
                            rowSpan: 0,
                        };
                    }
                    return {
                        rowSpan: record.rowSpan,
                    };
                },
            },
            {
                title: '返利方案编号',
                dataIndex: 'agreementId',
                ellipsis: true,
                width: 200,
                render: (text: any, record: any, index: number) => {
                    return text || '-';
                },
                onCell: (record) => {
                    if (!record.rowSpan) {
                        return {
                            rowSpan: 0,
                        };
                    }
                    return {
                        rowSpan: record.rowSpan,
                    };
                },
            },
            {
                title: '返利方案名称',
                dataIndex: 'agreementName',
                ellipsis: true,
                width: 200,
                render: (text: any, record: any, index: number) => {
                    return text || '-';
                },
                onCell: (record) => {
                    if (!record.rowSpan) {
                        return {
                            rowSpan: 0,
                        };
                    }
                    return {
                        rowSpan: record.rowSpan,
                    };
                },
            },
            {
                title: '下游企业',
                dataIndex: 'cidName',
                ellipsis: true,
                width: 200,
                render: (text: any, record: any, index: number) => {
                    return text || '-';
                },
                onCell: (record) => {
                    if (!record.rowSpan) {
                        return {
                            rowSpan: 0,
                        };
                    }
                    return {
                        rowSpan: record.rowSpan,
                    };
                },
            },
            {
                title: '下游客户',
                dataIndex: 'storeName',
                ellipsis: true,
                width: 100,
                render: (text: any, record: any, index: number) => {
                    return text || '-';
                },
                onCell: (record) => {
                    if (!record.rowSpan) {
                        return {
                            rowSpan: 0,
                        };
                    }
                    return {
                        rowSpan: record.rowSpan,
                    };
                },
            },
            {
                title: '核算期数',
                dataIndex: 'accountNum',
                ellipsis: true,
                width: 100,
                render: (text: any, record: any, index: number) => {
                    return text || '-';
                },
                onCell: (record) => {
                    if (!record.rowSpan) {
                        return {
                            rowSpan: 0,
                        };
                    }
                    return {
                        rowSpan: record.rowSpan,
                    };
                },
            },
            {
                title: '达量返进度',
                dataIndex: '',
                children: [
                    {
                        title: '返利要求',
                        dataIndex: 'rebateRequirements',
                        ellipsis: {
                            showTitle: false,
                        },
                        width: 240,
                        render: (text: any, record: any, index: number) => (
                            <Tooltip placement='topLeft' title={text}>
                                {text}
                            </Tooltip>
                        ),
                    },
                    {
                        title: '销售进度',
                        dataIndex: 'salesProgress',
                        ellipsis: {
                            showTitle: false,
                        },
                        width: 100,
                        render: (text: any, record: any, index: number) => (
                            <Tooltip placement='topLeft' title={text}>
                                {text}
                            </Tooltip>
                        ),
                    },
                ],
            },
            {
                title: '商品兑付进度',
                dataIndex: '',
                children: [
                    {
                        title: '约定商品',
                        dataIndex: 'fulfillGoodsName',
                        ellipsis: {
                            showTitle: false,
                        },
                        width: 240,
                        render: (text: any, record: any, index: number) => (
                            <Tooltip placement='topLeft' title={text}>
                                {text}
                            </Tooltip>
                        ),
                    },
                    {
                        title: '已核算数量',
                        dataIndex: 'accountedGoodsFulfillNum',
                        ellipsis: true,
                        width: 100,
                        render: (text: any, record: any, index: number) => {
                            return text || '-';
                        },
                    },
                    {
                        title: '已兑付数量',
                        dataIndex: 'goodsFulfilledNum',
                        ellipsis: true,
                        width: 100,
                        render: (text: any, record: any, index: number) => {
                            return text || '-';
                        },
                    },
                    {
                        title: '待兑付数量',
                        dataIndex: 'unaccountedGoodsFulfillNum',
                        ellipsis: true,
                        width: 100,
                        render: (text: any, record: any, index: number) => {
                            return text || '-';
                        },
                    },
                ],
            },
            {
                title: '现金兑付进度',
                dataIndex: '',
                children: [
                    {
                        title: '已核算金额',
                        dataIndex: 'accountedCashFulfillAmt',
                        ellipsis: true,
                        width: 100,
                        render: (text: any, record: any, index: number) => {
                            return text || '-';
                        },
                    },
                    {
                        title: '已兑付金额',
                        dataIndex: 'cashFulfilledAmt',
                        ellipsis: true,
                        width: 100,
                        render: (text: any, record: any, index: number) => {
                            return text || '-';
                        },
                    },
                    {
                        title: '未兑付金额',
                        dataIndex: 'unaccountedCashFulfillAmt',
                        ellipsis: true,
                        width: 100,
                        render: (text: any, record: any, index: number) => {
                            return text || '-';
                        },
                    },
                ],
            },
        ];
    }, [queryParams, pageData]);

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setQueryParams({ current, pageSize });
        }
    };

    const ResizableTitle = useCallback((props: any) => {
        const { onResize, width, ...restProps } = props;
        if (!width) {
            return <th {...restProps} />;
        }
        return (
            <Resizable
                width={width}
                height={0}
                onResize={onResize}
                draggableOpts={{ enableUserSelectHack: false }}
            >
                <th {...restProps} />
            </Resizable>
        );
    }, []);

    return (
        <div className={styles.container}>
            <ListFilter
                filterItems={filterItems}
                btnGroupConfig={btnGroupConfig}
                filterValues={store.queryParams}
            />
            <div className={styles.body}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id='rebateImplementAnalyseTable'
                        loading={listLoading}
                        className={styles.table}
                        rowKey={(record) => record?.id}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 350 }}
                        columns={columns}
                        components={{
                            header: {
                                cell: ResizableTitle,
                            },
                        }}
                        dataSource={pageData}
                        pagination={{
                            current,
                            pageSize,
                            total,
                            pageSizeOptions: [10, 20, 50, 100, 200],
                            onChange: onPaginationChange,
                            showSizeChanger: true,
                            showTotal: (total) => {
                                return `共${total}条记录`;
                            },
                        }}
                    />
                </div>
            </div>
        </div>
    );
});

export default RebateImplementAnalyse;
