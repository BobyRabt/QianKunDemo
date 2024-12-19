import { Button, Modal, Table } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useRef } from 'react';
import EditTags from './components/EditTags';
import styles from './index.less';
import CustomizedTagStore from './store/CustomizedTagStore';

const CustomizedTag = observer(() => {
    const store = useLocalObservable(() => new CustomizedTagStore());
    const { listLoading, queryParams, pageData, addTagModalVisible } = store;
    const { current, pageSize, total } = queryParams;
    const formRef = useRef(null); // 表格ref

    useEffect(() => {
        // store.fetchListData({});
    }, []);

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
            title: '标签名',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '标签值',
            dataIndex: '',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            width: 150,
            render: (text, record, index) => {
                return (
                    <>
                        <span
                            className={styles.distribute}
                            onClick={() => {
                                // setUserInfo(record);
                                store.setParams({ addTagModalVisible: true });
                            }}
                        >
                            编辑
                        </span>
                    </>
                );
            },
        },
    ];

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setParams({ queryParams: Object.assign({}, queryParams, { current, pageSize }) });
        }
    };

    const handleAddTag = () => {
        // formRef?.current?.form?.validateFields().then(async (res) => {
        //     const params = {
        //         realName: res.realName,
        //         jobNumber: res.jobNumber,
        //         phone: res.phone,
        //         portType: 'singer_plus_operator',
        //         resourceTemplateIdList: res.resourceTemplateIdList,
        //     };
        //     const { code } = await store.saveUserData(params);
        //     if (code === 0) {
        //         message.success('保存成功');
        //         store.setParams({ addTagModalVisible: false });
        //         store.fetchListData({});
        //     }
        // });
    };

    return (
        <div className={styles.container}>
            <div className={styles.body}>
                <div className={styles.optBtnWrapper}>
                    <Button
                        type='primary'
                        className={styles.createBtn}
                        onClick={() => {
                            store.setParams({ addTagModalVisible: true });
                        }}
                    >
                        新增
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
                    />
                </div>
            </div>
            <Modal
                className='base-modal'
                centered
                destroyOnClose
                style={{ height: 600 }}
                title='客户标签管理'
                open={addTagModalVisible}
                onOk={handleAddTag}
                onCancel={() => {
                    store.setParams({ addTagModalVisible: false });
                }}
            >
                <EditTags></EditTags>
            </Modal>
        </div>
    );
});

export default CustomizedTag;
