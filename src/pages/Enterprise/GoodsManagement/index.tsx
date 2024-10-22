// import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, message, Table } from 'antd';
import { cloneDeep } from 'lodash';
import styles from './index.less';

const GoodsManagement = () => {
    const filterItems = cloneDeep(FILTER_ARR.selectCustomer);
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
            dataIndex: '',
            key: '',
            width: 125,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '商品名称',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '品牌',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '单位换算',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '小单位编码',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '大单位编码',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '规格',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '已下发下游企业',
            dataIndex: '',
            key: '',
            width: 90,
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

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    // store.setParams(params);
                    // store.queryCustomerWithPagination({});
                },
            },
            auth: true,
        },
    };

    const onPaginationChange = (current: number, pageSize?: number) => {
        // if (pageSize) {
        //     store.setParams({ current, pageSize });
        // }
        // store.queryCustomerWithPagination({});
    };

    return (
        <div className={styles.container}>
            <div className={styles.filterContainer}>
                {/* <ListFilter filterItems={filterItems} btnGroupConfig={btnGroupConfig} /> */}
            </div>
            <div className={styles.optBtnWrapper}>
                <Button
                    type='primary'
                    className={styles.importBtn}
                    onClick={() => {
                        // store.exportReport('已解锁门店信息');
                        message.success('开始导出，即将自动下载文件');
                    }}
                >
                    导出
                </Button>
                <Button
                    type='default'
                    className={styles.createBtn}
                    onClick={() => {
                        // store.exportReport('已解锁门店信息');
                    }}
                >
                    新建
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

export default GoodsManagement;
