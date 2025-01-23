import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Divider, Pagination, Select, Table, Tag } from 'antd';
import { TableRowSelection } from 'antd/es/table/interface';
import { cloneDeep, concat, debounce, pullAll } from 'lodash';
import { observer } from 'mobx-react-lite';
import { useCallback, useEffect, useMemo, useState } from 'react';
import DownstreamEnterpriseStore from '../../store/DownstreamEnterpriseStore';
import styles from './index.less';

interface Props {
    store: DownstreamEnterpriseStore;
}

const HandoverCustomer = observer((props: Props) => {
    const { store } = props;
    const {
        authCompQueryParams,
        authCompList,
        handoverQueryParams,
        handoverCustomerList,
        selectHandoverCustomers,
        fromCid,
        fromCidName,
    } = store;
    const { current, pageSize, total } = handoverQueryParams;
    const [filterItems, setFilterItems] = useState(cloneDeep(FILTER_ARR.handoverCustomer));

    useEffect(() => {
        if (filterItems.length > 0) {
            let newFilterArr = cloneDeep(filterItems);
            newFilterArr.forEach((item) => {
                if (item.paramName === 'areaIds' || item.paramName === 'consumerManagerIds') {
                    item.params = {
                        fromCid: fromCid as any,
                    };
                }
            });
            setFilterItems(newFilterArr);
        }
    }, []);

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
            title: '客户名称',
            dataIndex: 'name',
            key: 'name',
            width: 150,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '客户编码',
            dataIndex: 'consumerCode',
            key: 'consumerCode',
            width: 150,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '渠道',
            dataIndex: 'groupName',
            key: 'groupName',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '所属业务员',
            dataIndex: 'consumerManagerName',
            key: 'consumerManagerName',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '状态',
            dataIndex: 'hasTransfer',
            key: 'hasTransfer',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text ? '已移交' : '未移交' || '-'}</span>;
            },
        },
        {
            title: '老板名称',
            dataIndex: 'contactName',
            key: 'contactName',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '老板电话',
            dataIndex: 'contactTel',
            key: 'contactTel',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '地址',
            dataIndex: 'address',
            key: 'address',
            width: 300,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
    ];

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    const param = Object.assign({}, handoverQueryParams, params);
                    store.setParams({ handoverQueryParams: param });
                    store.queryHandoverCustomerList();
                },
            },
            auth: true,
        },
        [ButtonType.RESET]: {
            auth: true,
        },
    };

    useEffect(() => {
        store.queryAuthCompList({});
    }, []);

    const onPaginationChange = (current: number, pageSize?: number) => {
        const newParams = Object.assign({}, handoverQueryParams, { current, pageSize });
        store.setParams({ handoverQueryParams: newParams });
        store.queryHandoverCustomerList();
    };

    const rowSelection: TableRowSelection<any> = {
        selectedRowKeys: selectHandoverCustomers,

        onSelect: (record: { id: number }, selected: any) => {
            let newArr = [];
            if (selected) {
                // 选中，添加
                newArr = [...selectHandoverCustomers, record.id];
            } else {
                // 取消选择
                newArr = selectHandoverCustomers.filter((item) => item !== record.id);
            }
            store.setParams({ selectHandoverCustomers: newArr });
        },
        onSelectAll: (selected: boolean, selectedRows: any, changeRows: { id: number }[]) => {
            const changeIds = changeRows.map((item: { id: number }) => item.id);
            let newArr = [];
            if (selected) {
                // 全选把change的记录加入
                newArr = concat(selectHandoverCustomers, changeIds);
            } else {
                // 取消全选把change的记录筛选掉
                newArr = [...pullAll(selectHandoverCustomers, changeIds)];
            }
            store.setParams({ selectHandoverCustomers: newArr });
        },
    };

    const handleCustomerChange = (val: number) => {
        if (val) {
            store.setParams({ toCid: val });
            store.queryHandoverCustomerList();
        }
    };

    const loadMore = useCallback(
        (e: { target: any }) => {
            const { target } = e;
            if (target.scrollTop + target.offsetHeight === target.scrollHeight) {
                const { current, total } = authCompQueryParams;
                if (authCompList.length < total) {
                    store.queryAuthCompList({
                        current: current + 1,
                    });
                }
            }
        },
        [authCompList.length, authCompQueryParams],
    );

    const onSearch = useMemo(
        () =>
            debounce((value) => {
                if (value?.length > 887) {
                    return;
                }
                const queryText = value.trim();
                store.queryAuthCompList({
                    keyword: queryText,
                });
            }, 1000),
        [],
    );

    return (
        <div className={styles.container}>
            <div className={styles.headerArea}>
                <p>
                    将<Tag>{fromCidName}</Tag>的客户，移交至：{' '}
                    <Select
                        allowClear
                        showSearch
                        style={{ width: 240 }}
                        optionFilterProp='label'
                        onChange={handleCustomerChange}
                        fieldNames={{ label: 'cidName', value: 'cid' }}
                        options={authCompList}
                        onPopupScroll={loadMore}
                        onSearch={onSearch}
                    />
                </p>
            </div>
            <Divider />
            <div className={styles.bodyArea}>
                <p style={{ marginBottom: 10 }}>请选择需要移交的客户：</p>
                <div className={styles.filterContainer}>
                    <ListFilter
                        filterItems={filterItems}
                        btnGroupConfig={btnGroupConfig}
                        filterValues={handoverQueryParams}
                    />
                </div>
                <div className={styles.tableContainer}>
                    <div className='base-table' style={{ width: '100%' }}>
                        <Table
                            id='HandoverCustomerTable'
                            rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                            loading={false}
                            scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 500 }}
                            columns={columns}
                            dataSource={handoverCustomerList}
                            rowKey='id'
                            rowSelection={rowSelection}
                            pagination={false}
                            footer={() => {
                                return (
                                    <div className={styles.footer}>
                                        <div className={styles.leftTotal}>
                                            已选择{selectHandoverCustomers.length}条记录
                                        </div>
                                        <div className={styles.rightPage}>
                                            <Pagination
                                                size='small'
                                                current={current}
                                                pageSize={pageSize}
                                                pageSizeOptions={['10', '20', '50', '100', '200']}
                                                total={total}
                                                showTotal={(total) => `共${total}条记录`}
                                                showSizeChanger
                                                onChange={onPaginationChange}
                                            />
                                        </div>
                                    </div>
                                );
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
});

export default HandoverCustomer;
