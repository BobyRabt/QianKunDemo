import { Button, Form, Input, Modal, Table, TreeSelect } from 'antd';
import cn from 'classnames';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import styles from './index.less';
import ChannelManagementStore from './store/ChannelManagementStore';

type OPT_TYPE = 'create' | 'update';
const TYPE = {
    create: '增加下级',
    update: '编辑',
};

const ChannelManagement = observer(() => {
    const [form] = Form.useForm();
    const store = useLocalObservable(() => new ChannelManagementStore());
    const { showLowLevelModal, dataSource } = store;
    const [modal, contextHolder] = Modal.useModal();
    const [optType, setOptType] = useState<OPT_TYPE>();
    const [curId, setCurId] = useState();

    const columns = [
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
                        <Button
                            className={styles.optBtn}
                            onClick={() => {
                                setOptType('create');
                                setCurId(record.id);
                                form.setFieldValue('parentId', record.id);
                                store.setParams({ showLowLevelModal: true });
                            }}
                        >
                            增加下级
                        </Button>
                        <Button
                            disabled={!record.parentId}
                            className={cn(styles.optBtn, !record.parentId && styles.disabledBtn)}
                            onClick={() => {
                                setOptType('update');
                                setCurId(record.id);
                                form.setFieldValue('parentId', record.parentId);
                                form.setFieldValue('name', record.name);
                                store.setParams({ showLowLevelModal: true });
                            }}
                        >
                            编辑
                        </Button>
                        <Button
                            disabled={!record.parentId}
                            className={cn(styles.optBtn, !record.parentId && styles.disabledBtn)}
                            onClick={async (event) => {
                                event.stopPropagation();
                                const confirmed = await modal.confirm({
                                    title: '是否确认删除该渠道',
                                });
                                // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                                confirmed && store.deleteChannel({ id: record.id });
                            }}
                        >
                            删除
                        </Button>
                    </div>
                );
            },
        },
    ];

    useEffect(() => {
        store.queryChannelList({});
    }, []);

    const handleLowLevel = () => {
        form.validateFields().then((values) => {
            let params = {
                parentId: values.parentId,
                name: values.name,
            };
            if (optType === 'create') {
                store.addChannel(params);
            } else {
                params = Object.assign({}, params, { id: curId });
                store.updateChannel(params);
            }
        });
    };

    return (
        <div className={styles.container}>
            {/* <div className={styles.optBtnWrapper}>
                <Button
                    type='default'
                    className={styles.createBtn}
                    onClick={() => {
                        store.setParams({ showLowLevelModal: true });
                    }}
                >
                    新建
                </Button>
            </div> */}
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
                        expandable={{
                            defaultExpandAllRows: true,
                            // defaultExpandedRowKeys: [-1],
                        }}
                        pagination={false}
                    />
                </div>
            </div>
            <Modal
                title={TYPE[optType]}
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
                        <TreeSelect
                            dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
                            allowClear
                            treeDefaultExpandAll
                            treeData={dataSource}
                            fieldNames={{ label: 'name', value: 'id' }}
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
            {contextHolder}
        </div>
    );
});

export default ChannelManagement;
