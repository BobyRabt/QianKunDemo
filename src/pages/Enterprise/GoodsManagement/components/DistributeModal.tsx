import { ListFilter } from '@/components';
import SimpleTab, { Tab } from '@/components/SimpleTab';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import type { TableProps } from 'antd';
import { message, Modal, Table } from 'antd';
import { cloneDeep } from 'lodash';
import { observer } from 'mobx-react-lite';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import styles from '../index.less';
import GoodsManagementStore from '../store/GoodsManagementStore';

type TableRowSelection<T extends object = object> = TableProps<T>['rowSelection'];

const distributeTabs = [
    { label: '已下发下游企业', value: 0 },
    { label: '未下发下游企业', value: 1 },
];

export interface DistributeModalRef {
    show: (_tab: 0 | 1, goodsId: number, goodsName: string) => void;
    hide: () => void;
}

type Props = {
    store: GoodsManagementStore;
    tab: 0 | 1;
    onFinishDistribute: () => void;
};

export default observer(
    forwardRef((props: Props, ref) => {
        const { store, tab, onFinishDistribute } = props;

        const {
            distributedData,
            noDistributedData,
            distributeSearchKey,
            distributeCurrent,
            distributePageSize,
            distributeTotal,

            selectedCompany,
        } = store;

        const [open, setOpen] = useState<boolean>(false);

        const [goodsId, setGoodsId] = useState<number>(0);

        const [goodsName, setGoodsName] = useState<string>('');

        const [distributeTab, setDistributeTab] = useState<0 | 1>(tab || 0);

        useEffect(() => {
            store.distributeCompanyList(false, distributeTab === 0 ? true : false, { goodsId });
        }, [distributeTab]);

        const show = (_tab: 0 | 1, _goodsId: number, _goodsName: string) => {
            setDistributeTab(_tab);
            setGoodsId(_goodsId);
            setGoodsName(_goodsName);
            setOpen(true);

            store.setDistributeCurrent(1);
            store.distributeCompanyList(false, _tab === 0 ? true : false, { goodsId: _goodsId });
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
                        store.distributeCompanyList(false, distributeTab === 0 ? true : false, {
                            goodsId,
                        });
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
                title: '舟谱账套编号',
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
            store.distributeCompanyList(false, distributeTab === 0 ? true : false, { goodsId });
        };

        const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
            store.setSelectedCompany(newSelectedRowKeys);
        };

        const rowSelection: TableRowSelection<any> = {
            selectedRowKeys: store.selectedCompany,
            onChange: onSelectChange,
        };

        const tableData = distributeTab === 0 ? distributedData : noDistributedData;
        return (
            <Modal
                title='商品档案下发'
                width={800}
                className='base-modal'
                centered
                destroyOnClose
                open={open}
                onOk={async () => {
                    if (distributeTab === 0) {
                        setOpen(false);
                    } else {
                        if (!selectedCompany?.length) {
                            message.error('请选择下发的企业');
                            return;
                        }
                        // @ts-ignore
                        const { code } = await store.distribute({ goodsIdList: [goodsId] });
                        if (code === 0) {
                            message.success('商品下发成功～');
                            onFinishDistribute?.();
                            store.setSelectedCompany([]);
                            setOpen(false);
                        } else {
                            message.error('下发失败，请稍后再试～');
                        }
                    }
                }}
                cancelText={''}
                onCancel={() => {
                    setOpen(false);
                }}
                okText={distributeTab === 0 ? '确定' : '下发'}
            >
                <div className={styles.distributeModalContent}>
                    <p className={styles.goodsName}>商品名称：{goodsName}</p>
                    <SimpleTab
                        tabs={distributeTabs}
                        tabIndex={distributeTab}
                        onChange={(tab: Tab) => {
                            setDistributeTab(tab.value);
                        }}
                        itemWidth={108}
                    />
                    <div className={styles.distributeFilterContainer}>
                        <ListFilter
                            filterItems={distributeFilterItems}
                            btnGroupConfig={distributeBtnGroupConfig}
                        />
                    </div>
                    <div className='base-table' style={{ width: '100%' }}>
                        <Table
                            id={`GoodsManagementDistributeTable`}
                            rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                            loading={false}
                            scroll={{ y: 300 }}
                            columns={distributeColumns}
                            dataSource={tableData}
                            rowKey='id'
                            rowSelection={distributeTab === 1 ? rowSelection : undefined}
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
