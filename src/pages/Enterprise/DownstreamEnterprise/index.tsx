import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Button, Form, Input, message, Modal, Select, Table, Tooltip } from 'antd';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import DownstreamEnterpriseStore from './store/DownstreamEnterpriseStore';

enum BIND_STATUS {
    YES = '已授权',
    NO = '未授权',
}

const DownstreamEnterprise = observer(() => {
    const [enpForm] = Form.useForm();
    const [confForm] = Form.useForm();
    const store = useLocalObservable(() => new DownstreamEnterpriseStore());
    const { dataSource, addEnterpriseModal, synConfigureModal, queryParams } = store;
    const { current, pageSize, total } = queryParams;
    const filterItems = cloneDeep(FILTER_ARR.downstreamEnterprise);
    const [modal, contextHolder] = Modal.useModal();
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
            dataIndex: 'cidName',
            key: 'cidName',
            // width: 175,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人',
            dataIndex: 'linkman',
            key: 'linkman',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人手机号',
            dataIndex: 'linkmanPhone',
            key: 'linkmanPhone',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '授权状态',
            dataIndex: 'bindStatus',
            key: 'bindStatus',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{BIND_STATUS[text] || '-'}</span>;
            },
        },
        {
            title: '舟谱帐套编号',
            dataIndex: 'cid',
            key: 'cid',
            width: 120,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '同步商品数',
            dataIndex: 'syncGoodsCount',
            key: 'syncGoodsCount',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: (
                <span>
                    <Tooltip placement='top' title={''}>
                        数据授权
                        <QuestionCircleOutlined />
                    </Tooltip>
                </span>
            ),
            dataIndex: '',
            key: '',
            width: 90,
            render: (text, record, index) => {
                return (
                    <div className={styles.optWrapper}>
                        <Button
                            className={styles.optBtn}
                            onClick={async () => {
                                if (!record.linkmanPhone) {
                                    message.error('分销商未绑定手机号，请绑定手机号后重试！');
                                    return;
                                }
                                if (record.bindStatus === 'YES') {
                                    const confirmed = await modal.confirm({
                                        title: '是否确认解绑该企业',
                                    });
                                    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                                    confirmed &&
                                        store.unbindDownstreamEnterprise({ id: record.id });
                                } else {
                                    const confirmed = await modal.confirm({
                                        title: '是否确认绑定该企业',
                                    });
                                    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
                                    confirmed && store.bindDownstreamEnterprise({ id: record.id });
                                }
                            }}
                        >
                            {record.bindStatus === 'YES' ? '解绑' : '绑定'}
                        </Button>
                    </div>
                );
            },
        },
        {
            title: (
                <span>
                    <Tooltip
                        placement='top'
                        title={
                            '采销协同是为了解决下游企业跟集团总部之间跨账套的采购订单和销售订单的数据协同：一旦下游企业创建跟集团总部的采购订单，集团总部账套下会自动生成对应的销售订单。'
                        }
                    >
                        采销协同
                        <QuestionCircleOutlined />
                    </Tooltip>
                </span>
            ),
            dataIndex: '',
            key: '',
            width: 90,
            render: (text, record, index) => {
                return (
                    <div className={styles.optWrapper}>
                        <Button
                            className={styles.optBtn}
                            onClick={() => {
                                store.setParams({ synConfigureModal: true });
                            }}
                        >
                            协同配置
                        </Button>
                    </div>
                );
            },
        },
    ];

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    store.setParams({ queryParams: params });
                    store.queryDownstreamEnterpriseList({});
                },
            },
            auth: true,
        },
        [ButtonType.RESET]: {
            auth: true,
        },
    };

    useEffect(() => {
        store.queryDownstreamEnterpriseList({});
    }, []);

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setParams({ queryParams: { current, pageSize } });
        }
        store.queryDownstreamEnterpriseList({});
    };

    const handleCreateDownEnp = () => {
        enpForm.validateFields().then((values) => {
            const param = {
                cidName: values.cidName,
                linkman: values.linkman,
                linkmanPhone: values.linkmanPhone,
            };
            store.addDownstreamEnterprise(param);
        });
    };

    const handleSynConfigure = () => {};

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
                        message.success('开始导入，即将刷新列表');
                    }}
                >
                    导入
                </Button>
                <Button
                    type='default'
                    className={styles.createBtn}
                    onClick={() => {
                        store.setParams({ addEnterpriseModal: true });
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
                title='新建下游企业'
                width={650}
                className='base-modal'
                centered
                destroyOnClose
                open={addEnterpriseModal}
                onOk={handleCreateDownEnp}
                onCancel={() => {
                    store.setParams({ addEnterpriseModal: false });
                }}
            >
                <Form
                    form={enpForm}
                    style={{ width: 500 }}
                    clearOnDestroy={true}
                    layout='horizontal'
                    labelCol={{ span: 6 }}
                    wrapperCol={{ span: 18 }}
                >
                    <Form.Item
                        label='下游企业名称'
                        name='cidName'
                        rules={[{ required: true, message: '请填写下游企业名称' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                    <Form.Item
                        label='联系人'
                        name='linkman'
                        rules={[{ required: true, message: '请填写联系人' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                    <Form.Item
                        label='联系方式'
                        name='linkmanPhone'
                        rules={[{ required: true, message: '请填写联系方式' }]}
                    >
                        <Input></Input>
                    </Form.Item>
                </Form>
            </Modal>
            <Modal
                title='采销协同配置'
                width={650}
                className='base-modal'
                centered
                destroyOnClose
                open={synConfigureModal}
                onOk={handleSynConfigure}
                onCancel={() => {
                    store.setParams({ synConfigureModal: false });
                }}
            >
                <Form
                    form={confForm}
                    clearOnDestroy={true}
                    layout='horizontal'
                    labelCol={{ span: 4 }}
                    wrapperCol={{ span: 20 }}
                >
                    <p style={{ marginBottom: 20 }}>
                        当总部账套销售订单完成时，对应的下游企业账套下自动采购入库。
                    </p>
                    <Form.Item
                        label='客户'
                        name=''
                        rules={[{ required: true, message: '请选择客户' }]}
                    >
                        <Select placeholder={'为当前下游企业关联总部账套中的客户'}></Select>
                    </Form.Item>
                    <Form.Item
                        label='仓库'
                        name=''
                        rules={[{ required: true, message: '请选择仓库' }]}
                    >
                        <Select placeholder={'为当前下游企业选择采购入库仓库'}></Select>
                    </Form.Item>
                </Form>
            </Modal>
            {contextHolder}
        </div>
    );
});

export default DownstreamEnterprise;
