import { ListFilter } from '@/components';
import styles from './index.less';
import { Button, Table } from 'antd';
import { useEffect } from 'react';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { SorterResult } from 'antd/es/table/interface';
import promotionExecutionAnalyseStore from './store/promotionExecutionAnalyseStore';
import dayjs from 'dayjs';

const PromotionExecutionAnalyse = observer(() => {
    const store = useLocalObservable(() => new promotionExecutionAnalyseStore());
    const filterItems = cloneDeep(FILTER_ARR.promotionExecutionAnalyse);
    const { listLoading, queryParams, pageData, pollFlag } = store;
    const { current, pageSize, total } = queryParams;

    useEffect(() => {
        const params = {
            beginDate: dayjs().startOf('month').format('YYYY-MM-DD'),
            endDate: dayjs().format('YYYY-MM-DD'),
        };
        store.setQueryParams(Object.assign({}, queryParams, params));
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
            title: '下游企业',
            dataIndex: 'cid_name',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '促销活动',
            dataIndex: 'sg_promotion_name',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '促销类型',
            dataIndex: 'sg_big_type_name',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '促销投放客户数',
            dataIndex: 'uni_promo_total_store_cnt',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '促销下单客户数',
            dataIndex: 'uni_promo_order_store_cnt',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '促销订单数',
            dataIndex: 'uni_promo_order_bill_cnt',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '主品销售数量',
            dataIndex: 'uni_promo_sales_main_mix_unit_qty',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '主品销售金额',
            dataIndex: 'uni_promo_sales_main_amt',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '赠品数量',
            dataIndex: 'uni_promo_sales_gift_mix_unit_qty',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '赠品成本金额',
            dataIndex: 'uni_promo_sales_gift_cost_amt',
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
                <div className={styles.optBtnWrapper}>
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

export default PromotionExecutionAnalyse;
