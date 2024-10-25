import SimpleTab, { Tab } from "@/components/SimpleTab";
import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, message, Table, Modal } from 'antd';
import { cloneDeep } from 'lodash';
import styles from '../index.less';
import GoodsManagementStore from "../store/GoodsManagementStore";
import { useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { observer } from "mobx-react-lite";
import type { TableProps } from 'antd';

type TableRowSelection<T extends object = object> = TableProps<T>['rowSelection'];

export interface BatchDistributeModalRef {
    show: () => void;
    hide: () => void;
}

type Props = {
    store: GoodsManagementStore,
    onFinishDistribute: () => void;
};

export default observer(forwardRef((props: Props, ref) => {

    const {
        store,
        onFinishDistribute,
    } = props;

    const { 
        
     } = store;

    const [open, setOpen] = useState<boolean>(false);

    useEffect(() => {
        store.distributeCompanyList(true, true);
    }, []);

    const show = () => {
        setOpen(true);
    }

    const hide = () => {
        setOpen(false);
    }

    useImperativeHandle(ref, () => {
        return {
            show, hide,
        };
    });

    const distributeFilterItems = cloneDeep(FILTER_ARR.goodsManagementDistribute);

    const distributeBtnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    store.setDistributeSearchKey = params.keyword
                    store.distributeCompanyList(true, true);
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
            dataIndex: 'goodsCode',
            key: 'goodsCode',
            width: 125,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人',
            dataIndex: 'goodsName',
            key: 'goodsName',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人手机号',
            dataIndex: 'brandName',
            key: 'brandName',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '舟谱帐套编号',
            dataIndex: 'unitFactorName',
            key: 'unitFactorName',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
    ];

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setDistributeCurrent(current);
            store.setDistributePageSize(pageSize);
        }
        store.distributeCompanyList(true, true);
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
            onOk={() => {
                
            }}
            cancelText={''}
            onCancel={() => {
                setOpen(false);
            }}
            okText={'下发'}
        >
            <div className={styles.distributeModalContent}>
                <div className={styles.distributeFilterContainer}>
                    <ListFilter filterItems={distributeFilterItems} btnGroupConfig={distributeBtnGroupConfig} />
                </div>

                <Table
                    id={`GoodsManagementDistributeTable`}
                    rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                    loading={false}
                    scroll={{ y: 300 }}
                    columns={distributeColumns}
                    dataSource={[{}, {}, {}]}
                    rowKey='id'
                    rowSelection={rowSelection}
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
        </Modal>
    );
}));
