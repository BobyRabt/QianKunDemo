import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Table } from 'antd';
import { SorterResult } from 'antd/es/table/interface';
import dayjs from 'dayjs';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import auditPerformanAnalyseStore from './store/auditPerformanAnalyseStore';

const AuditPerformanAnalyse = observer(() => {
    const store = useLocalObservable(() => new auditPerformanAnalyseStore());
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
            title: '任务编号',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '任务名称',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '下游企业',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '上报客户数',
            dataIndex: '',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '上报次数',
            dataIndex: '',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '上报人数',
            dataIndex: '',
            ellipsis: true,
            width: 100,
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
                {/* <div className={styles.optBtnWrapper}>
                    <Button
                        loading={pollFlag}
                        disabled={pollFlag}
                        type='primary'
                        className={styles.create_btn}
                        onClick={() => {
                            store.updatePromotionList();
                        }}
                    >
                        {pollFlag ? '正在处理' : '刷新促销'}
                    </Button>
                </div> */}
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

export default AuditPerformanAnalyse;
