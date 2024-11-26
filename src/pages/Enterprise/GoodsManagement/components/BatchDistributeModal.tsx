import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import type { TableProps } from 'antd';
import { message, Modal, Table } from 'antd';
import { cloneDeep } from 'lodash';
import { observer } from 'mobx-react-lite';
import { forwardRef, useImperativeHandle, useState } from 'react';
import styles from '../index.less';
import GoodsManagementStore from '../store/GoodsManagementStore';

type TableRowSelection<T extends object = object> = TableProps<T>['rowSelection'];

export interface BatchDistributeModalRef {
    show: () => void;
    hide: () => void;
}

type Props = {
    store: GoodsManagementStore;
    onFinishDistribute: () => void;
};

export default observer(
    forwardRef((props: Props, ref) => {
        const { store, onFinishDistribute } = props;

        const {
            noDistributedData,
            distributeSearchKey,
            distributeCurrent,
            distributePageSize,
            distributeTotal,

            selectedCompany,
        } = store;

        const [open, setOpen] = useState<boolean>(false);

        const show = () => {
            setOpen(true);

            store.distributeCompanyList(true, false);
        };

        const hide = () => {
            setOpen(false);
        };

        useImperativeHandle(ref, () => {
            return {
                show,
                hide,
            };
        });

        const distributeFilterItems = cloneDeep(FILTER_ARR.goodsManagementDistribute);

        const distributeBtnGroupConfig = {
            [ButtonType.QUERY]: {
                callback: {
                    onClick: (params: any) => {
                        store.setDistributeSearchKey = params.keyword;
                        store.distributeCompanyList(true, false);
                    },
                },
                auth: true,
            },
        };

        const distributeColumns = [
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
                dataIndex: 'cidName',
                key: 'cidName',
                width: 125,
                render: (text: number, record: any, index: number) => {
                    return <span>{text || '-'}</span>;
                },
            },
            {
                title: '联系人',
                dataIndex: 'linkman',
                key: 'linkman',
                width: 90,
                render: (text: number, record: any, index: number) => {
                    return <span>{text || '-'}</span>;
                },
            },
            {
                title: '联系人手机号',
                dataIndex: 'linkmanPhone',
                key: 'linkmanPhone',
                width: 90,
                render: (text: number, record: any, index: number) => {
                    return <span>{text || '-'}</span>;
                },
            },
            {
                title: '舟谱帐套编号',
                dataIndex: 'cid',
                key: 'cid',
                width: 90,
                render: (text: number, record: any, index: number) => {
                    return <span>{text || '-'}</span>;
                },
            },
        ];

        const onPaginationChange = (current: number, pageSize?: number) => {
            store.setDistributeCurrent(current || 1);
            store.setDistributePageSize(pageSize || 10);
            store.distributeCompanyList(true, false);
        };

        const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
            store.setSelectedCompany(newSelectedRowKeys);
        };

        const rowSelection: TableRowSelection<any> = {
            selectedRowKeys: store.selectedCompany,
            onChange: onSelectChange,
        };

        return (
            <Modal
                title='商品档案下发'
                width={800}
                className='base-modal'
                centered
                destroyOnClose
                open={open}
                onOk={async () => {
                    if (!selectedCompany?.length) {
                        message.error('请选择下发的企业');
                        return;
                    }
                    // @ts-ignore
                    const { code } = await store.distribute();
                    if (code === 0) {
                        message.success('商品下发成功～');
                        onFinishDistribute?.();
                        store.setSelectedCompany([]);
                        setOpen(false);
                    } else {
                        message.error('下发失败，请稍后再试～');
                    }
                }}
                cancelText={''}
                onCancel={() => {
                    setOpen(false);
                }}
                okText={'下发'}
            >
                <div className={styles.distributeModalContent}>
                    <div className={styles.distributeFilterContainer}>
                        <ListFilter
                            filterItems={distributeFilterItems}
                            btnGroupConfig={distributeBtnGroupConfig}
                        />
                    </div>
                    <div className='base-table' style={{ width: '100%' }}>
                        <Table
                            id={`GoodsManagementBatchDistributeTable`}
                            rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                            loading={false}
                            scroll={{ y: 300 }}
                            columns={distributeColumns}
                            dataSource={noDistributedData}
                            rowKey='id'
                            rowSelection={rowSelection}
                            pagination={{
                                current: distributeCurrent,
                                pageSize: distributePageSize,
                                total: distributeTotal,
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
            </Modal>
        );
    }),
);
