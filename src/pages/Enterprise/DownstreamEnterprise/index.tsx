import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, message, Table } from 'antd';
import { cloneDeep } from 'lodash';
import styles from './index.less';

const DownstreamEnterprise = () => {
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
            title: '下游企业名称',
            dataIndex: '',
            key: '',
            width: 175,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人手机号',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '授权状态',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '舟谱帐套编号',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '开拓客户数',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '同步商品数',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '数据授权',
            dataIndex: '',
            key: '',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '采销协同',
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
                <ListFilter filterItems={filterItems} btnGroupConfig={btnGroupConfig} />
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
                        id={`DownstreamEnterpriseTable`}
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        loading={false}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 370 }}
                        columns={columns}
                        // dataSource={dataSource}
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

export default DownstreamEnterprise;
