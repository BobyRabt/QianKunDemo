import { Descriptions, Drawer, Image, Table } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import styles from './index.less';
import auditPerformanAnalyseDetailStore from './store/auditPerformanAnalyseDetailStore';

type Props = {
    id: number;
    taskName: string;
    cidName: string;
};

type Columns = {
    title: any;
    dataIndex: any;
    key: any;
    width?: number;
    ellipsis?: boolean;
    render?: (text: any, record: any, index: number) => React.ReactNode;
};

const AuditPerformanAnalyseDetail = observer((props: Props) => {
    const { id, taskName, cidName } = props;
    const store = useLocalObservable(() => new auditPerformanAnalyseDetailStore());
    const { listLoading, queryParams, pageColumns, pageData } = store;
    const { current, pageSize, total } = queryParams;
    const [columns, setColumns] = useState<Columns[]>([]);
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        store.setQueryParams({ id });
        store.fetchListHeader();
        store.fetchListData();
    }, []);

    useEffect(() => {
        if (pageColumns && pageColumns.length > 0) {
            let newColumn: Columns[] = [];
            newColumn.push({
                title: '序号',
                dataIndex: 'index',
                key: 'index',
                width: 100,
                render: (_text: any, _record: any, index: number) => {
                    return index + 1;
                },
            });
            pageColumns.forEach((item) => {
                if (item.type === 'IMAGE_TYPE') {
                    newColumn.push({
                        title: item.header,
                        dataIndex: item.field,
                        key: item.id,
                        width: 200,
                        render: (text: any, _record: any, _index: number) => {
                            const imgs = (text as string)
                                .split(',')
                                .map((item, index) => (
                                    <Image
                                        key={index}
                                        src={item}
                                        height={30}
                                        preview={{ src: item }}
                                    />
                                ));
                            return <div>{imgs}</div>;
                        },
                    });
                } else {
                    newColumn.push({
                        title: item.header,
                        dataIndex: item.field,
                        key: item.id,
                        width: 200,
                        ellipsis: true,
                    });
                }
            });
            // newColumn.push({
            //     title: '操作',
            //     dataIndex: 'action',
            //     key: 'action',
            //     width: 100,
            //     render: (_text, _record, _index) => {
            //         return (
            //             <>
            //                 <span
            //                     className={styles.distribute}
            //                     onClick={() => {
            //                         setDrawerOpen(true);
            //                     }}
            //                 >
            //                     详情
            //                 </span>
            //             </>
            //         );
            //     },
            //     ellipsis: false,
            // });
            setColumns(newColumn);
        }
    }, [pageColumns]);

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setQueryParams({ current, pageSize });
            store.fetchListData();
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.body}>
                <div className={styles.desContainer}>
                    <Descriptions
                        size={'small'}
                        items={[
                            {
                                key: 'task_name',
                                label: '任务名称',
                                children: taskName || '-',
                            },
                            {
                                key: 'cid_name',
                                label: '执行下游企业',
                                children: cidName || '-',
                            },
                        ]}
                    />
                </div>

                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id='auditPerformanAnalyseTable'
                        rowClassName={(_record, i) => (i % 2 === 1 ? styles.even : '')}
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
                    />
                </div>
            </div>
            {/* <Drawer title='详情' open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                <p>Some contents...</p>
            </Drawer> */}
        </div>
    );
});

export default AuditPerformanAnalyseDetail;
