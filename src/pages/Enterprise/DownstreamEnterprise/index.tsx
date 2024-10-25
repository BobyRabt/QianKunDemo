import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, Form, Input, message, Modal, Table } from 'antd';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import DownstreamEnterpriseStore from './store/DownstreamEnterpriseStore';

const DownstreamEnterprise = observer(() => {
    const [form] = Form.useForm();
    const store = useLocalObservable(() => new DownstreamEnterpriseStore());
    const { dataSource, showEnterpriseModal } = store;
    const filterItems = cloneDeep(FILTER_ARR.downstreamEnterprise);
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
        [ButtonType.RESET]: {
            auth: true,
        },
    };

    useEffect(() => {
        // store.queryDownstreamEnterpriseList({});
    }, []);

    const onPaginationChange = (current: number, pageSize?: number) => {
        // if (pageSize) {
        //     store.setParams({ current, pageSize });
        // }
        // store.queryCustomerWithPagination({});
    };

    const handleCreateDownEnp = () => {};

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
                title='新建下游企业'
                width={800}
                className='base-modal'
                centered
                destroyOnClose
                open={showEnterpriseModal}
                onOk={handleCreateDownEnp}
                onCancel={() => {
                    store.setParams({ showEnterpriseModal: false });
                }}
            >
                <Form form={form} style={{ width: 350 }} clearOnDestroy={true}>
                    <Form.Item
                        label='下游企业名称'
                        name=''
                        rules={[{ required: true, message: '请填写下游企业名称' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                    <Form.Item
                        label='联系人'
                        name=''
                        rules={[{ required: true, message: '请填写联系人' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                    <Form.Item
                        label='联系方式'
                        name=''
                        rules={[{ required: true, message: '请填写联系方式' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                </Form>
            </Modal>
            <Modal
                title='采销协同配置'
                width={800}
                className='base-modal'
                centered
                destroyOnClose
                open={showEnterpriseModal}
                onOk={handleCreateDownEnp}
                onCancel={() => {
                    // store.setParams({ showEnterpriseModal: false });
                }}
            >
                <Form form={form} style={{ width: 350 }} clearOnDestroy={true}>
                    <Form.Item
                        label='客户'
                        name=''
                        rules={[{ required: true, message: '请选择客户' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                    <Form.Item
                        label='业务员'
                        name=''
                        rules={[{ required: true, message: '请选择业务员' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                    <Form.Item
                        label='仓库'
                        name=''
                        rules={[{ required: true, message: '请选择仓库' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
});

export default DownstreamEnterprise;
