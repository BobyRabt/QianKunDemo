import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, Table } from 'antd';
import { SorterResult } from 'antd/es/table/interface';
import dayjs from 'dayjs';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import employeeListStore from './store/employeeListStore';

const EmployeeList = observer(() => {
    const store = useLocalObservable(() => new employeeListStore());
    const filterItems = cloneDeep(FILTER_ARR.auditPerformanAnalyse);
    const { listLoading, queryParams, pageData, pollFlag } = store;
    const { current, pageSize, total } = queryParams;

    useEffect(() => {
        const params = {
            beginDate: dayjs().startOf('month').format('YYYY-MM-DD'),
            endDate: dayjs().format('YYYY-MM-DD'),
        };
        // store.setQueryParams(Object.assign({}, queryParams, params));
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
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '编号',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '账号',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '状态',
            dataIndex: '',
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
                        className={styles.create_btn}
                        onClick={() => {
                            // store.updatePromotionList();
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
        </div>
    );
});

export default EmployeeList;
