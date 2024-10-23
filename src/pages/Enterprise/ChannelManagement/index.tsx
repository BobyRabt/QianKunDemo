import { Button, Cascader, Form, Input, message, Modal, Table } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import ChannelManagementStore from './store/ChannelManagementStore';

const ChannelManagement = observer(() => {
    const [form] = Form.useForm();
    const store = useLocalObservable(() => new ChannelManagementStore());
    const { showLowLevelModal } = store;
    const { dataSource } = store;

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
            dataIndex: 'name',
            key: 'name',
            width: 175,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '操作',
            dataIndex: 'opt',
            key: '',
            width: 90,
            render: (text, record, index) => {
                return (
                    <div className={styles.optWrapper}>
                        <span
                            className={styles.optBtn}
                            onClick={() => {
                                // setAcctype(1);
                                // setPoiId(record.poiId);
                                store.setParams({ showLowLevelModal: true });
                            }}
                        >
                            增加下级
                        </span>
                        <span
                            className={styles.optBtn}
                            onClick={() => {
                                store.setParams({ showLowLevelModal: true });
                            }}
                        >
                            编辑
                        </span>
                        <span className={styles.optBtn} onClick={() => {}}>
                            删除
                        </span>
                    </div>
                );
            },
        },
    ];

    useEffect(() => {
        store.queryChannelList({});
    }, []);

    const onPaginationChange = (current: number, pageSize?: number) => {
        // if (pageSize) {
        //     store.setParams({ current, pageSize });
        // }
        // store.queryCustomerWithPagination({});
    };

    const handleLowLevel = () => {
        form.validateFields().then(async (values) => {
            const params = {
                parentId: values.parentId,
                name: values.name,
            };
            const { code } = await store.addChannel(params);
            if (code === 0) {
                message.success('新增成功');
                store.setParams({ showLowLevelModal: false });
                store.queryChannelList({});
            }
        });
    };

    return (
        <div className={styles.container}>
            <div className={styles.optBtnWrapper}>
                <Button
                    type='default'
                    className={styles.createBtn}
                    onClick={() => {
                        store.setParams({ showLowLevelModal: true });
                    }}
                >
                    新建
                </Button>
            </div>
            <div className={styles.tableContainer}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id={`ChannelManagementTable`}
                        rowClassName={(record, i) => (i % 2 === 1 ? styles.even : '')}
                        loading={false}
                        scroll={{ x: window.innerWidth - 500, y: window.innerHeight - 370 }}
                        columns={columns}
                        dataSource={dataSource}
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
            <Modal
                title='增加下级'
                width={600}
                className='base-modal'
                centered
                destroyOnClose
                open={showLowLevelModal}
                onOk={handleLowLevel}
                onCancel={() => {
                    store.setParams({ showLowLevelModal: false });
                }}
            >
                <Form
                    form={form}
                    style={{ width: 350 }}
                    clearOnDestroy={true}
                    layout='horizontal'
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <Form.Item
                        label='父类'
                        name='parentId'
                        rules={[{ required: true, message: '请选择父类' }]}
                    >
                        <Cascader
                            options={
                                dataSource?.length > 0 ? dataSource : [{ value: -1, label: '无' }]
                            }
                            changeOnSelect
                        />
                    </Form.Item>
                    <Form.Item
                        label='渠道名称'
                        name='name'
                        rules={[{ required: true, message: '请填写渠道名称' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
});

export default ChannelManagement;
