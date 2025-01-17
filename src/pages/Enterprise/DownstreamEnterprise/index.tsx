import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import UserInfoStore from '@/store/UserInfoStore';
import { QuestionCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Form, Input, message, Modal, Select, Table, Tooltip } from 'antd';
import { cloneDeep, debounce } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import BatchImport from './components/BatchImport';
import HandoverCustomer from './components/HandoverCustomer';
import SelectCustomer from './components/SelectCustomer';
import SyncGoodsTable from './components/SyncGoodsTable';
import styles from './index.less';
import DownstreamEnterpriseStore from './store/DownstreamEnterpriseStore';

enum BIND_STATUS {
    YES = '已授权',
    NO = '未授权',
    WAIT = '等待授权',
}

enum MODAL_STATUS {
    ADD = '新增',
    UPDATE = '编辑',
}

const DownstreamEnterprise = observer(() => {
    const [enpForm] = Form.useForm();
    const [confForm] = Form.useForm();
    const store = useLocalObservable(() => new DownstreamEnterpriseStore());
    const {
        dataSource,
        addEnterpriseModal,
        synConfigureModal,
        syncGoodsModal,
        customerModal,
        importModal,
        handoverCustomerModal,
        queryParams,
        consumerList,
        warehouseList,
        // regionList,
        downWarehouseId,
        topConsumerId,
        customerQueryParams,
        selectCompId,
    } = store;
    const { current, pageSize, total } = queryParams;
    const filterItems = cloneDeep(FILTER_ARR.downstreamEnterprise);
    const [modal, contextHolder] = Modal.useModal();
    const [selectCustomerId, setSelectCustomerId] = useState<number>();
    const customersRef = useRef(null); // 客户弹窗ref
    const [modalState, setModalState] = useState<'ADD' | 'UPDATE'>('ADD');
    const [id, setId] = useState<number>();

    let columns = [
        {
            title: '序号',
            dataIndex: 'index',
            key: 'index',
            width: 50,
            render: (_text: number, _record: any, index: number) => {
                return <span>{index + 1}</span>;
            },
        },
        {
            title: '下游企业名称',
            dataIndex: 'cidName',
            key: 'cidName',
            width: 200,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人',
            dataIndex: 'linkman',
            key: 'linkman',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '联系人手机号',
            dataIndex: 'linkmanPhone',
            key: 'linkmanPhone',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '省',
            dataIndex: 'province',
            key: 'province',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '市',
            dataIndex: 'city',
            key: 'city',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '区',
            dataIndex: 'district',
            key: 'district',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '渠道类型',
            dataIndex: 'channel',
            key: 'channel',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{_record?.ext?.channel || '-'}</span>;
            },
        },
        {
            title: '层级',
            dataIndex: 'level',
            key: 'level',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{_record?.ext?.level || '-'}</span>;
            },
        },
        {
            title: '授权状态',
            dataIndex: 'bindStatus',
            key: 'bindStatus',
            width: 90,
            render: (text: number, _record: any, _index: number) => {
                return <span>{BIND_STATUS[text] || '-'}</span>;
            },
        },
        {
            title: '舟谱账套编号',
            dataIndex: 'cid',
            key: 'cid',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '舟谱账套名称',
            dataIndex: 'saasCidName',
            key: '',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '账套管理员',
            dataIndex: 'saasBossPhone',
            key: '',
            width: 120,
            render: (text: number, _record: any, _index: number) => {
                return <span>{text || '-'}</span>;
            },
        },
        {
            title: '同步商品数',
            dataIndex: 'syncGoodsCount',
            key: 'syncGoodsCount',
            width: 90,
            render: (text: number, _record: any, _index: number) => {
                if (_record.syncGoodsCount) {
                    return (
                        <div className={styles.optWrapper}>
                            <Button
                                className={styles.optBtn}
                                onClick={() => {
                                    store.setParams({
                                        syncGoodsModal: true,
                                        subCompanyId: _record.id,
                                    });
                                }}
                            >
                                {text || '-'}
                            </Button>
                        </div>
                    );
                } else {
                    return <span>{text || '-'}</span>;
                }
            },
        },
        {
            title: (
                <span>
                    <Tooltip
                        placement='top'
                        title={'下游企业联系人收到短信后，通过短信中的链接完成数据授权'}
                    >
                        数据授权
                        <QuestionCircleOutlined />
                    </Tooltip>
                </span>
            ),
            dataIndex: '数据授权',
            key: 'dataAuthorization',
            width: 90,
            render: (_text, record, _index) => {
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
                                    if (confirmed) {
                                        store.unbindDownstreamEnterprise({ id: record.id });
                                    }
                                } else {
                                    const confirmed = await modal.confirm({
                                        title: '是否确认绑定该企业',
                                    });
                                    if (confirmed) {
                                        store.bindDownstreamEnterprise({ id: record.id });
                                    }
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
            dataIndex: '采销协同',
            key: 'synergistic',
            width: 90,
            render: (_text, record, _index) => {
                return (
                    <div className={styles.optWrapper}>
                        <Button
                            className={styles.optBtn}
                            onClick={() => {
                                if (record.bindStatus === 'NO') {
                                    message.error('请先进行数据授权后重试！');
                                    return;
                                }
                                store.queryDownstreamWarehouseList({ subCompanyId: record.id });
                                store.queryDownstreamConsumerList({
                                    subCompanyId: record.id,
                                    current: 1,
                                    size: 50,
                                    isTable: true,
                                });
                                store.queryDownstreamEnterpriseConfig({ subCompanyId: record.id });
                                store.setParams({
                                    synConfigureModal: true,
                                    selectCompId: record.id,
                                });
                            }}
                        >
                            协同配置
                        </Button>
                    </div>
                );
            },
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            width: 180,
            render: (text, record, index) => {
                return (
                    <div className={styles.optWrapper}>
                        <Button
                            className={styles.optBtn}
                            onClick={() => {
                                setId(record.id);
                                setModalState('UPDATE');
                                store.setParams({ addEnterpriseModal: true });
                                // let region = [];
                                // if (record.province) {
                                //     region.push(record.province);
                                // }
                                // if (record.city) {
                                //     region.push(record.city);
                                // }
                                // if (record.district) {
                                //     region.push(record.district);
                                // }
                                enpForm.setFieldsValue({
                                    cidName: record.cidName,
                                    linkman: record.linkman,
                                    linkmanPhone: record.linkmanPhone,
                                    // region: region,
                                });
                                store.querySubCompanyRegionList();
                            }}
                        >
                            编辑
                        </Button>
                        <Button
                            className={
                                record.bindStatus === 'NO' ? styles.optBtn : styles.disabledBtn
                            }
                            disabled={record.bindStatus === 'NO' ? false : true}
                            onClick={() => {
                                modal.confirm({
                                    title: '是否确认删除该下游企业',
                                    content: '',
                                    centered: true,
                                    okText: '确认',
                                    cancelText: '取消',
                                    async onOk() {
                                        const { code } = await store.deleteEnterpriseById({
                                            id: record.id,
                                        });
                                        if (code === 0) {
                                            store.queryDownstreamEnterpriseList();
                                            message.success('删除成功！');
                                        } else {
                                            message.error('删除失败！');
                                        }
                                    },
                                    onCancel() {},
                                });
                            }}
                        >
                            删除
                        </Button>
                        <Button
                            className={
                                record.bindStatus === 'YES' ? styles.optBtn : styles.disabledBtn
                            }
                            disabled={record.bindStatus === 'YES' ? false : true}
                            onClick={() => {
                                store.setParams({
                                    fromCid: record.cid,
                                    fromCidName: record.cidName,
                                    handoverCustomerModal: true,
                                });
                            }}
                        >
                            移交客户
                        </Button>
                    </div>
                );
            },
        },
    ];
    if (UserInfoStore.userInfo?.companyType === 'SINGER_GROUP') {
        columns = columns.filter((item) => item.key !== 'synergistic');
    }

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    const param = Object.assign({}, queryParams, params);
                    store.setParams({ queryParams: param });
                    store.queryDownstreamEnterpriseList();
                },
            },
            auth: true,
        },
        [ButtonType.RESET]: {
            auth: true,
        },
    };

    useEffect(() => {
        store.queryDownstreamEnterpriseList();
    }, []);

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setParams({ queryParams: { current, pageSize } });
        }
        store.queryDownstreamEnterpriseList();
    };

    const loadMore = useCallback(
        (e: { target: any }) => {
            const { target } = e;
            if (target.scrollTop + target.offsetHeight === target.scrollHeight) {
                const { current, total } = customerQueryParams;
                if (consumerList.length < total) {
                    store.queryDownstreamConsumerList({
                        current: current + 1,
                    });
                }
            }
        },
        [consumerList.length, customerQueryParams],
    );

    const onSearch = useMemo(
        () =>
            debounce((value) => {
                if (value?.length > 887) {
                    return;
                }
                const queryText = value.trim();
                store.queryDownstreamConsumerList({
                    keyword: queryText,
                    isTable: true,
                });
            }, 300),
        [],
    );

    const handleCreateDownEnp = () => {
        enpForm.validateFields().then((values) => {
            if (modalState === 'ADD') {
                const param = {
                    cidName: values.cidName,
                    linkman: values.linkman,
                    linkmanPhone: values.linkmanPhone,
                };
                store.addDownstreamEnterprise(param);
            } else {
                const param = {
                    id,
                    cidName: values.cidName,
                    linkman: values.linkman,
                    linkmanPhone: values.linkmanPhone,
                    // province: values.region[0],
                    // city: values.region[1],
                    // district: values.region[2],
                };
                store.updateEnterprise(param);
            }
        });
    };

    // 采销协同配置
    const handleSynConfigure = () => {
        confForm.validateFields().then((values) => {
            const params = {
                subCompanyId: selectCompId,
                topConsumerId: values.topConsumerId,
                downWarehouseId: values.downWarehouseId,
            };
            store.saveDownstreamEnterpriseConfig(params);
        });
        store.setParams({ downWarehouseId: null, topConsumerId: null });
    };

    // 客户选择
    const handleSelectCustomer = () => {
        if (customersRef && customersRef?.current) {
            const selectedId = customersRef?.current?.selectedRowKey[0];
            confForm.setFieldValue('topConsumerId', selectedId);
            store.setParams({ customerModal: false });
        }
    };

    // 移交客户
    const handleSaveHandoverCustomer = () => {
        store.saveHandoverCustomer();
    };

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
                        store.setParams({ importModal: true });
                    }}
                >
                    导入
                </Button>
                <Button
                    type='default'
                    className={styles.createBtn}
                    onClick={() => {
                        setModalState('ADD');
                        enpForm.resetFields();
                        store.setParams({ addEnterpriseModal: true });
                    }}
                >
                    新建
                </Button>
            </div>
            <div className={styles.tableContainer}>
                <div className='base-table' style={{ width: '100%' }}>
                    <Table
                        id='DownstreamEnterpriseTable'
                        rowClassName={(_record, i) => (i % 2 === 1 ? styles.even : '')}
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
                title={`${MODAL_STATUS[modalState]}下游企业`}
                width={650}
                className='base-modal'
                centered
                destroyOnClose
                forceRender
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
                    {/* {modalState === 'UPDATE' && (
                        <Form.Item
                            label='省市区'
                            name='region'
                            rules={[{ required: true, message: '请选择省市区' }]}
                        >
                            <Cascader
                                changeOnSelect
                                options={regionList}
                                fieldNames={{ label: 'name', value: 'code', children: 'children' }}
                            />
                        </Form.Item>
                    )} */}
                </Form>
            </Modal>
            <Modal
                title='采销协同配置'
                width={650}
                className='base-modal'
                wrapClassName={styles.container}
                centered
                destroyOnClose
                open={synConfigureModal}
                onOk={handleSynConfigure}
                onCancel={() => {
                    store.setParams({ downWarehouseId: null, topConsumerId: null });
                    store.setParams({ synConfigureModal: false });
                }}
            >
                <Form
                    form={confForm}
                    clearOnDestroy={true}
                    layout='horizontal'
                    labelCol={{ span: 4 }}
                    wrapperCol={{ span: 20 }}
                    initialValues={{
                        topConsumerId: topConsumerId,
                        downWarehouseId: downWarehouseId,
                    }}
                >
                    <p style={{ marginBottom: 20 }}>
                        当总部账套销售订单完成时，对应的下游企业账套下自动采购入库。
                    </p>
                    <Form.Item
                        label='客户'
                        name='topConsumerId'
                        rules={[{ required: true, message: '请选择客户' }]}
                    >
                        <Select
                            allowClear
                            showSearch
                            fieldNames={{ label: 'name', value: 'id' }}
                            options={consumerList}
                            placeholder={'为当前下游企业关联总部账套中的客户'}
                            optionFilterProp='label'
                            filterOption={(input, option) =>
                                (option?.name ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            onPopupScroll={loadMore}
                            onSearch={onSearch}
                            suffixIcon={
                                <SearchOutlined
                                    style={{ fontSize: 16, color: '#3333338a' }}
                                    onClick={() => {
                                        const selected = confForm.getFieldValue('topConsumerId');
                                        if (selected) {
                                            setSelectCustomerId(selected);
                                        }
                                        store.setParams({ customerModal: true });
                                    }}
                                />
                            }
                        ></Select>
                    </Form.Item>
                    <Form.Item
                        label='仓库'
                        name='downWarehouseId'
                        rules={[{ required: true, message: '请选择仓库' }]}
                    >
                        <Select
                            allowClear
                            showSearch
                            fieldNames={{ label: 'name', value: 'id' }}
                            options={warehouseList}
                            placeholder={'为当前下游企业账套选择采购入库的仓库'}
                            optionFilterProp='label'
                            filterOption={(input, option) =>
                                (option?.name ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                        ></Select>
                    </Form.Item>
                </Form>
            </Modal>
            <Modal
                title='选择客户'
                width={900}
                className='base-modal'
                wrapClassName={styles.container}
                centered
                destroyOnClose
                open={customerModal}
                onOk={handleSelectCustomer}
                onCancel={() => {
                    store.setParams({ customerModal: false });
                }}
                footer={() => {
                    return (
                        <div className={styles.footerWrapper}>
                            <div className={styles.leftWrapper}>
                                <span>提示：双击客户可直接选中并关闭弹窗</span>
                            </div>
                            <div>
                                <Button
                                    style={{ marginRight: 10 }}
                                    onClick={() => {
                                        store.setParams({ customerModal: false });
                                    }}
                                >
                                    取消
                                </Button>
                                <Button type='primary' onClick={handleSelectCustomer}>
                                    确定
                                </Button>
                            </div>
                        </div>
                    );
                }}
            >
                <SelectCustomer
                    ref={customersRef}
                    store={store}
                    selectCustomerId={selectCustomerId}
                    onOk={handleSelectCustomer}
                ></SelectCustomer>
            </Modal>
            <Modal
                title='批量导入'
                width={600}
                className='base-modal'
                wrapClassName={styles.container}
                centered
                destroyOnClose
                open={importModal}
                onOk={() => {
                    message.success('开始导入，即将刷新列表');
                }}
                onCancel={() => {
                    store.setParams({ importModal: false });
                }}
                footer={null}
            >
                <BatchImport store={store}></BatchImport>
            </Modal>
            <Modal
                title='下游企业下发商品列表'
                width={900}
                className='base-modal'
                wrapClassName={styles.container}
                centered
                destroyOnClose
                open={syncGoodsModal}
                footer={null}
                onCancel={() => {
                    store.setParams({ syncGoodsModal: false });
                }}
            >
                <SyncGoodsTable store={store}></SyncGoodsTable>
            </Modal>
            <Modal
                title='移交客户'
                width={1000}
                className='base-modal'
                wrapClassName={styles.container}
                centered
                destroyOnClose
                open={handoverCustomerModal}
                footer={() => {
                    return (
                        <div className={styles.handoverFooterWrapper}>
                            <Button type='primary' onClick={handleSaveHandoverCustomer}>
                                确认移交
                            </Button>
                        </div>
                    );
                }}
                onCancel={() => {
                    store.clearModalData();
                    store.setParams({ handoverCustomerModal: false });
                }}
            >
                <HandoverCustomer store={store}></HandoverCustomer>
            </Modal>
            {contextHolder}
        </div>
    );
});

export default DownstreamEnterprise;
