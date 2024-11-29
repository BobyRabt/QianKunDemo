import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Table } from 'antd';
import { cloneDeep } from 'lodash';
import { observer } from 'mobx-react-lite';
import { forwardRef, Key, useImperativeHandle, useState } from 'react';
import styles from './index.less';

type Props = {
    store: any;
    selectCustomerId: number | undefined;
    onOk: () => void;
};

const SelectCustomer = (props: Props, ref: any) => {
    const { store, selectCustomerId, onOk } = props;
    const [selectedRowKey, setSelectedRowKey] = useState<React.Key[]>([selectCustomerId]);
    const { consumerList, customerQueryParams } = store;
    const { loading, current, pageSize, total } = customerQueryParams;
    const filterItems = cloneDeep(FILTER_ARR.selectCustomer);
    const columns = [
        {
            title: '客户',
            dataIndex: 'name',
            width: 140,
        },
        {
            title: '老板名称',
            width: 80,
            dataIndex: 'contactName',
        },
        {
            title: '老板电话',
            width: 80,
            dataIndex: 'contactTel',
        },
        {
            title: '地址',
            width: 150,
            dataIndex: 'address',
        },
    ];

    useImperativeHandle(
        ref,
        () => {
            return {
                selectedRowKey,
            };
        },
        [selectedRowKey],
    );

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    const newParams = Object.assign({}, customerQueryParams, params);
                    store.setParams({ customerQueryParams: newParams });
                    store.queryDownstreamConsumerList({ isTable: true });
                },
            },
            auth: true,
        },
    };

    // 可选择行的配置
    const rowSelection = {
        type: 'radio',
        selectedRowKeys: selectedRowKey,
        onSelect: (record: { id: Key }) => {
            if (record && record.id) {
                setSelectedRowKey([record.id]);
            }
        },
    };

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            const newParams = Object.assign({}, customerQueryParams, { current, pageSize });
            store.setParams({ customerQueryParams: newParams });
        }
        store.queryDownstreamConsumerList({ isTable: true });
    };

    return (
        <div className={styles.container}>
            <ListFilter filterItems={filterItems} btnGroupConfig={btnGroupConfig} />
            <div className={styles.body}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id='SelectCustomerTable'
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        scroll={{ x: 727, y: 380 }}
                        rowSelection={rowSelection}
                        rowKey={(record) => record?.id}
                        loading={loading}
                        columns={columns}
                        dataSource={consumerList}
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
                        onRow={(record) => ({
                            onClick: (e) => {
                                e.stopPropagation();
                                if (record?.id === selectedRowKey[0]) {
                                    return;
                                }
                                setSelectedRowKey([record.id]);
                            },
                            onDoubleClick: (e) => {
                                e.stopPropagation();
                                setSelectedRowKey([record.id]);
                                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                                onOk && onOk();
                            },
                        })}
                    />
                </div>
            </div>
        </div>
    );
};

export default observer(forwardRef(SelectCustomer));
