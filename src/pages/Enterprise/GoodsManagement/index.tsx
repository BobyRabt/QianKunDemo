import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import type { TableProps } from 'antd';
import { Button, message, Table, Tree } from 'antd';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useRef } from 'react';
import BatchDistributeModal, { BatchDistributeModalRef } from './components/BatchDistributeModal';
import DistributeModal, { DistributeModalRef } from './components/DistributeModal';
import styles from './index.less';
import GoodsManagementStore from './store/GoodsManagementStore';

const TreeNode = Tree.TreeNode;

type TableRowSelection<T extends object = object> = TableProps<T>['rowSelection'];

const GoodsManagement = () => {
    const store = useLocalObservable(() => new GoodsManagementStore());
    const { pageData, total, current, pageSize, selectedGoods, categoryTree } = store;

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
        {
            title: '重量',
            dataIndex: 'weight',
            key: 'weight',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '供货渠道',
            dataIndex: 'channelDesc',
            key: 'channelDesc',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{_record?.extendedField?.channelDesc || '-'}</span>;
            },
        },
        {
            title: '商品分级',
            dataIndex: 'gradeDesc',
            key: 'gradeDesc',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{_record?.extendedField?.gradeDesc || '-'}</span>;
            },
        },
        {
            title: '商品用途',
            dataIndex: 'useageDesc',
            key: 'useageDesc',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{_record?.extendedField?.useageDesc || '-'}</span>;
            },
        },
        {
            title: '已下发下游企业',
            dataIndex: 'distributeCount',
            key: 'distributeCount',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return (
                    <span
                        className={styles.distributeCount}
                        onClick={() => {
                            distributeModalRef.current?.show(0, record.id, record.goodsName);
                        }}
                    >
                        {text}
                    </span>
                );
            },
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return (
                    <span
                        className={styles.distribute}
                        onClick={() => {
                            distributeModalRef.current?.show(1, record.id, record.goodsName);
                        }}
                    >
                        下发
                    </span>
                );
            },
        },
    ];

    useEffect(() => {
        store.queryGoodsList();
        store.queryCategoryTreeList();
    }, []);

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    store.setSearchKey(params.keyword);
                    store.setBrandName(params.brandName);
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

    const renderTreeNodes = (data: any[], keys?: Array<string>) => {
        if (data && data.length) {
            return data.map((item) => (
                <TreeNode key={`${item.typeChain}`} title={item.name}>
                    {item.children &&
                        item.children.length > 0 &&
                        renderTreeNodes(item.children, keys)}
                </TreeNode>
            ));
        }
    };

    const handleTreeSelect = (val: any) => {
        const categoryId = val?.length > 0 ? val[0] : null;
        store.setCategoryChain(categoryId);
        store.queryGoodsList();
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
                <div className={styles.leftTree}>
                    <div className={styles.titleWrapper}>
                        <h3>商品类别</h3>
                    </div>
                    <div className={styles.treeWrapper}>
                        {categoryTree && categoryTree.length > 0 && (
                            <Tree defaultExpandAll onSelect={handleTreeSelect} height={440}>
                                {renderTreeNodes(categoryTree)}
                            </Tree>
                        )}
                    </div>
                </div>
                <div className={styles.rightTable}>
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
            </div>

            {/** 已下发模态框 **/}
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

            {/** 未下发模态框 **/}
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
