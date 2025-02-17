import { DragFixedTable, IconFont, ListFilter } from '@/components';
import { COLUMN_CONFIG_TYPE } from '@/constants';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import request from '@/utils/request';
import type { TableProps } from 'antd';
import { Button, message, Modal, Table, Tree } from 'antd';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useRef, useState } from 'react';
import BatchDistributeModal, { BatchDistributeModalRef } from './components/BatchDistributeModal';
import DistributeModal, { DistributeModalRef } from './components/DistributeModal';
import styles from './index.less';
import GoodsManagementStore from './store/GoodsManagementStore';

const TreeNode = Tree.TreeNode;

type TableRowSelection<T extends object = object> = TableProps<T>['rowSelection'];

const GoodsManagement = () => {
    const store = useLocalObservable(() => new GoodsManagementStore());
    const { pageData, total, current, pageSize, selectedGoods, categoryTree } = store;
    const filterItems = cloneDeep(FILTER_ARR.goodsManagement);

    const distributeModalRef = useRef<DistributeModalRef>(null);
    const batchDistributeModalRef = useRef<BatchDistributeModalRef>(null);

    //自定义列
    const [dragModalVisible, setDragModalVisible] = useState(false);
    const [columns, setColumns] = useState([]);
    const fixColumnRef = useRef(null);

    const getTableHeader = async () => {
        const { code, data } = await request('apiQueryCustomColumn', {
            type: COLUMN_CONFIG_TYPE['GoodsManagement'],
        });
        if (code === 0 && data) {
            const { columnList } = data;
            const customerColumns = columnList.filter(
                (item: { selected: boolean }) => item.selected,
            );
            let newColumn = [
                {
                    title: (
                        <IconFont
                            type='icon-xitongguanli'
                            className={styles.iconshezhi}
                            onClick={() => {
                                setDragModalVisible(true);
                            }}
                        />
                    ),
                    dataIndex: 'index',
                    fixed: true,
                    width: 50,
                    render: (text: number, record: any, index: number) => {
                        return <span>{index + 1}</span>;
                    },
                },
            ];
            customerColumns.forEach((item) => {
                const obj = {
                    title: item.name,
                    dataIndex: item.field,
                    fixed: item.fixed,
                    width: 120,
                    render: (text: number, record: any, index: number) => {
                        return <span>{text || '-'}</span>;
                    },
                };
                newColumn.push(obj);
            });
            newColumn.push(
                {
                    title: '已下发下游企业',
                    dataIndex: 'distributeCount',
                    width: 120,
                    render: (text: number, record: any, index: number) => {
                        return (
                            <span
                                className={styles.distributeCount}
                                onClick={() => {
                                    distributeModalRef.current?.show(
                                        0,
                                        record.id,
                                        record.goodsName,
                                    );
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
                    width: 90,
                    render: (text: number, record: any, index: number) => {
                        return (
                            <span
                                className={styles.distribute}
                                onClick={() => {
                                    distributeModalRef.current?.show(
                                        1,
                                        record.id,
                                        record.goodsName,
                                    );
                                }}
                            >
                                下发
                            </span>
                        );
                    },
                },
            );
            setColumns(newColumn);
        }
    };

    useEffect(() => {
        store.queryGoodsList();
        store.queryCategoryTreeList();
        getTableHeader();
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

    const handleSaveCustomColumn = async () => {
        const columnList = fixColumnRef?.current?.getColumns();
        if (columnList) {
            const newColumn = columnList?.map((item: any, index: number) => {
                return {
                    ...item,
                    sortNum: index + 1,
                };
            });
            const params = {
                columnList: newColumn,
                type: COLUMN_CONFIG_TYPE['GoodsManagement'],
            };
            const { code } = await request('apiSaveCustomColumn', params);
            if (code === 0) {
                message.success('修改成功');
                setDragModalVisible(false);
                getTableHeader();
            }
        }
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

            {/** 自定义列模态框 **/}
            <Modal
                title='列设置'
                width={900}
                className='base-modal'
                centered
                destroyOnClose
                forceRender
                open={dragModalVisible}
                onOk={handleSaveCustomColumn}
                onCancel={() => {
                    setDragModalVisible(false);
                }}
            >
                <DragFixedTable ref={fixColumnRef} type={COLUMN_CONFIG_TYPE['GoodsManagement']} />
            </Modal>
        </div>
    );
};

export default observer(GoodsManagement);
