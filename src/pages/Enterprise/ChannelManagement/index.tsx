import { Table } from 'antd';
import styles from './index.less';

const ChannelManagement = () => {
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
            title: '渠道名称',
            dataIndex: '',
            key: '',
            width: 175,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '操作',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
    ];

    const onPaginationChange = (current: number, pageSize?: number) => {
        // if (pageSize) {
        //     store.setParams({ current, pageSize });
        // }
        // store.queryCustomerWithPagination({});
    };

    return (
        <div className={styles.container}>
            <div className={styles.tableContainer}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id={`ChannelManagementTable`}
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        loading={false}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 370 }}
                        columns={columns}
                        dataSource={[]}
                        rowKey='id'
                        pagination={{
                            // current,
                            // pageSize,
                            // total,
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
};

export default ChannelManagement;
