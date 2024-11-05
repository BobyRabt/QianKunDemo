import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, message, Table } from 'antd';
import { cloneDeep } from 'lodash';
import styles from './index.less';
import { useEffect, useRef } from 'react';
import GoodsManagementStore from './store/GoodsManagementStore';
import { useLocalObservable, observer } from 'mobx-react-lite';
import DistributeModal, { DistributeModalRef } from './components/DistributeModal';
import BatchDistributeModal, { BatchDistributeModalRef } from './components/BatchDistributeModal';
import type { TableProps } from 'antd';

type TableRowSelection<T extends object = object> = TableProps<T>['rowSelection'];

const GoodsManagement = () => {
    const store = useLocalObservable(() => new GoodsManagementStore());
    const { pageData, total, current, pageSize, selectedGoods } = store;

    const distributeModalRef = useRef<DistributeModalRef>(null);
    const batchDistributeModalRef = useRef<BatchDistributeModalRef>(null);

    const filterItems = cloneDeep(FILTER_ARR.goodsManagement);

    const columns = [
        {
            title: '序号',
            dataIndex: 'index',
            key: 'index',
            width: 50,
            render: (text: number, record: any, index: number) => {
                return <span>{index + 1}</span>;
            },
        },
        {
            title: '商品编号',
            dataIndex: 'goodsCode',
            key: 'goodsCode',
            width: 125,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '商品名称',
            dataIndex: 'goodsName',
            key: 'goodsName',
            width: 150,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '品牌',
            dataIndex: 'brandName',
            key: 'brandName',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '单位换算',
            dataIndex: 'unitFactorName',
            key: 'unitFactorName',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '小单位编码',
            dataIndex: 'baseBarcode',
            key: 'baseBarcode',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '大单位编码',
            dataIndex: 'pkgBarcode',
            key: 'pkgBarcode',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        // {
        //     title: '规格',
        //     dataIndex: 'specification',
        //     key: 'specification',
        //     width: 90,
        //     render: (text: number, record: any, index: number) => {
        //         return <span>{text || '-'}</span>;
        //     },
        // },
        {
            title: '已下发下游企业',
            dataIndex: 'distributeCount',
            key: 'distributeCount',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span className={styles.distributeCount} onClick={() => {
                    distributeModalRef.current?.show(0, record.id, record.goodsName);
                }}>{text}</span>;
            },
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span className={styles.distribute} onClick={() => {
                    distributeModalRef.current?.show(1, record.id, record.goodsName);
                }}>下发</span>;
            },
        },
    ];

    useEffect(() => {
        store.queryGoodsList();
    }, []);

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    store.setSearchKey(params.keyword);
                    store.setCurrent(1);
                    store.queryGoodsList();
                },
            },
            auth: true,
        },
        [ButtonType.RESET]: {
            auth: true,
        },
    };

    const onPaginationChange = (current: number, pageSize?: number) => {
        store.setCurrent(current || 1);
        store.setPageSize(pageSize || 10);
        store.queryGoodsList();
    };

    const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
        store.setSelectedGoods(newSelectedRowKeys);
    };

    const rowSelection: TableRowSelection<any> = {
        selectedRowKeys: selectedGoods,
        onChange: onSelectChange,
    };

    return (
        <div className={styles.container}>
            <div className={styles.filterContainer}>
                <ListFilter filterItems={filterItems} btnGroupConfig={btnGroupConfig} />
            </div>
            <div className={styles.optBtnWrapper}>
                <Button
                    type='primary'
                    className={styles.importBtn}
                    onClick={() => {
                        store.pullGoodsList();
                    }}
                >
                    刷新
                </Button>
                <Button
                    type='primary'
                    className={styles.importBtn}
                    onClick={() => {
                        if (!selectedGoods?.length) {
                            message.error('请先选择商品');
                            return;
                        }
                        batchDistributeModalRef.current?.show();
                    }}
                >
                    批量下发
                </Button>
            </div>
            <div className={styles.tableContainer}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id={`GoodsManagementTable`}
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        loading={false}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 370 }}
                        columns={columns}
                        dataSource={pageData}
                        rowKey='id'
                        rowSelection={rowSelection}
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

            <DistributeModal
                ref={distributeModalRef}
                store={store}
                tab={0}
                onFinishDistribute={() => {
                    store.queryGoodsList();

                    // 后台异步数据更新，增加一个延迟查询
                    setTimeout(() => {
                        store.queryGoodsList();
                    }, 3000);
                }}
            />

            <BatchDistributeModal
                ref={batchDistributeModalRef}
                store={store}
                onFinishDistribute={() => {
                    store.queryGoodsList();

                    // 后台异步数据更新，增加一个延迟查询
                    setTimeout(() => {
                        store.queryGoodsList();
                    }, 3000);
                }}
            />
        </div>
    );
};

export default observer(GoodsManagement);
