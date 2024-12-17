import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, Modal, Table } from 'antd';
import { SorterResult } from 'antd/es/table/interface';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import AddEmployee from './components/AddEmployee';
import styles from './index.less';
import EmployeeListStore from './store/EmployeeListStore';

const EmployeeList = observer(() => {
    const store = useLocalObservable(() => new EmployeeListStore());
    const filterItems = cloneDeep(FILTER_ARR.auditPerformanAnalyse);
    const { listLoading, queryParams, pageData, addEmployeeModalVisible } = store;
    const { current, pageSize, total } = queryParams;

    useEffect(() => {
        store.fetchListData({});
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

    const columns = [
        {
            title: '序号',
            dataIndex: 'index',
            key: 'index',
            fixed: true,
            width: 50,
            render: (text: any, record: any, index: number) => {
                return index + 1;
            },
        },
        {
            title: '员工',
            dataIndex: 'realName',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '编号',
            dataIndex: 'jobNumber',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '账号',
            dataIndex: 'phone',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '角色',
            dataIndex: 'resourceTemplateList',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '状态',
            dataIndex: 'status',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
    ];

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setQueryParams({ current, pageSize });
        }
    };

    const handleAddEmployee = () => {};

    return (
        <div className={styles.container}>
            <ListFilter
                filterItems={filterItems}
                btnGroupConfig={btnGroupConfig}
                filterValues={store.queryParams}
            />
            <div className={styles.body}>
                <div className={styles.optBtnWrapper}>
                    <Button
                        type='primary'
                        className={styles.createBtn}
                        onClick={() => {
                            store.setParams({ addEmployeeModalVisible: true });
                        }}
                    >
                        新增
                    </Button>
                </div>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id='promotionExecutionAnalyseTable'
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        loading={listLoading}
                        className={styles.table}
                        rowKey={(record) => record?.id}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 350 }}
                        columns={columns}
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
                        sortDirections={['ascend', 'descend']}
                        onChange={(_1, _2, sorter: SorterResult<any> | SorterResult<any>[]) => {
                            // @ts-ignore
                            const { order, field } = sorter;
                            store.switchOrder(field, order);
                        }}
                    />
                </div>
            </div>
            <Modal
                className='base-modal'
                centered
                destroyOnClose
                style={{ height: 600 }}
                title='新建员工'
                open={addEmployeeModalVisible}
                onOk={handleAddEmployee}
                onCancel={() => {
                    store.setParams({ addEmployeeModalVisible: false });
                }}
            >
                <AddEmployee></AddEmployee>
            </Modal>
        </div>
    );
});

export default EmployeeList;
