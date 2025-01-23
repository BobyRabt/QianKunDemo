import { Table } from 'antd';
import { observer } from 'mobx-react-lite';
import { useEffect } from 'react';
import DownstreamEnterpriseStore from '../../store/DownstreamEnterpriseStore';
import styles from './index.less';

interface Props {
    store: DownstreamEnterpriseStore;
}

const SyncGoodsTable = observer((props: Props) => {
    const { store } = props;
    const { goodsQueryParams, goodsPageData, goodsLoading } = store;
    const { current, pageSize, total } = goodsQueryParams;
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
    ];

    useEffect(() => {
        store.queryGoodsList();
    }, []);

    const onPaginationChange = (current: number, pageSize?: number) => {
        const newParams = Object.assign({}, goodsQueryParams, { current, pageSize });
        store.setParams({ goodsQueryParams: newParams });
        store.queryGoodsList();
    };

    return (
        <div className={styles.container}>
            <div className={styles.tableContainer}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id='GoodsManagementTable'
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        loading={goodsLoading}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 370 }}
                        columns={columns}
                        dataSource={goodsPageData}
                        rowKey='id'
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
    );
});

export default SyncGoodsTable;
