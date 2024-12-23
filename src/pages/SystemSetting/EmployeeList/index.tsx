import { ListFilter } from '@/components';
import { ButtonType, FILTER_ARR } from '@/constants/filterConstants';
import { Button, message, Modal, Table } from 'antd';
import { cloneDeep } from 'lodash';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { Key, useEffect, useRef, useState } from 'react';
import AddEmployee from './components/AddEmployee';
import styles from './index.less';
import EmployeeListStore from './store/EmployeeListStore';

const EmployeeList = observer(() => {
    const store = useLocalObservable(() => new EmployeeListStore());
    const filterItems = cloneDeep(FILTER_ARR.auditPerformanAnalyse);
    const { listLoading, queryParams, pageData, addEmployeeModalVisible, roleList } = store;
    const { current, pageSize, total } = queryParams;
    const [modal, contextHolder] = Modal.useModal();
    const formRef = useRef(null); // 表格ref
    const [userInfo, setUserInfo] = useState(null);

    useEffect(() => {
        store.fetchListData({});
        store.fetchRoleListData();
    }, []);

    const btnGroupConfig = {
        [ButtonType.QUERY]: {
            callback: {
                onClick: (params: any) => {
                    store.setParams({ queryParams: Object.assign({}, queryParams, params) });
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
            title: '员工',
            dataIndex: 'realName',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '编号',
            dataIndex: 'jobNumber',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '账号',
            dataIndex: 'phone',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '角色',
            dataIndex: 'resourceTemplateList',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any) => {
                return record?.resourceTemplateList?.map(
                    (item: { id: Key; templateName: string }, index: number) => (
                        <span key={item.id}>
                            {item.templateName}{' '}
                            {index === record.resourceTemplateList?.length - 1 ? '' : '、'}
                        </span>
                    ),
                );
            },
        },
        {
            title: '状态',
            dataIndex: 'status',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return (
                    <span className={text === 'ON' ? styles.statusOn : styles.statusOff}>
                        {text === 'ON' ? '正常' : '停用'}
                    </span>
                );
            },
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            width: 150,
            render: (text, record, index) => {
                return (
                    <div className={styles.optWrapper}>
                        <Button
                            disabled={record.portType === 'singer_plus_admin'}
                            className={
                                record.portType === 'singer_plus_admin'
                                    ? styles.disabledBtn
                                    : styles.optBtn
                            }
                            onClick={() => {
                                setUserInfo(record);
                                store.setParams({ addEmployeeModalVisible: true });
                            }}
                        >
                            编辑
                        </Button>
                        <Button
                            disabled={record.portType === 'singer_plus_admin'}
                            className={
                                record.portType === 'singer_plus_admin'
                                    ? styles.disabledBtn
                                    : styles.optBtn
                            }
                            onClick={() => {
                                modal.confirm({
                                    title: `是否${record.status === 'ON' ? '停用' : '启用'}该角色`,
                                    content: '',
                                    centered: true,
                                    okText: '确认',
                                    cancelText: '取消',
                                    async onOk() {
                                        if (record.status === 'ON') {
                                            const { code } = await store.disableUser({
                                                id: record.id,
                                            });
                                            if (code === 0) {
                                                message.success('停用该角色成功！');
                                                store.fetchListData({});
                                            } else {
                                                message.error('停用该角色失败，请重试！');
                                            }
                                        } else {
                                            const { code } = await store.enableUser({
                                                id: record.id,
                                            });
                                            if (code === 0) {
                                                message.success('启用该角色成功！');
                                                store.fetchListData({});
                                            } else {
                                                message.error('启用该角色失败，请重试！');
                                            }
                                        }
                                    },
                                    onCancel() {},
                                });
                            }}
                        >
                            {record.status === 'ON' ? '停用' : '启用'}
                        </Button>
                    </div>
                );
            },
        },
    ];

    const onPaginationChange = (current: number, pageSize?: number) => {
        if (pageSize) {
            store.setParams({ queryParams: Object.assign({}, queryParams, { current, pageSize }) });
        }
    };

    const handleAddEmployee = () => {
        formRef?.current?.form?.validateFields().then(async (res) => {
            if (!userInfo) {
                const params = {
                    realName: res.realName,
                    jobNumber: res.jobNumber,
                    phone: res.phone,
                    portType: 'singer_plus_operator',
                    resourceTemplateIdList: res.resourceTemplateIdList,
                };
                const { code } = await store.saveUserData(params);
                if (code === 0) {
                    message.success('新增成功');
                    store.setParams({ addEmployeeModalVisible: false });
                    store.fetchListData({});
                }
            } else {
                const params = {
                    id: userInfo?.id,
                    jobNumber: res.jobNumber,
                    realName: res.realName,
                    resourceTemplateIdList: res.resourceTemplateIdList,
                };
                const { code } = await store.updateUserData(params);
                if (code === 0) {
                    message.success('修改成功');
                    store.setParams({ addEmployeeModalVisible: false });
                    store.fetchListData({});
                }
            }
        });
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
                        type='primary'
                        className={styles.createBtn}
                        onClick={() => {
                            setUserInfo(null);
                            store.setParams({ addEmployeeModalVisible: true });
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
                title='编辑员工'
                open={addEmployeeModalVisible}
                onOk={handleAddEmployee}
                onCancel={() => {
                    store.setParams({ addEmployeeModalVisible: false });
                }}
            >
                <AddEmployee ref={formRef} roleList={roleList} userInfo={userInfo}></AddEmployee>
            </Modal>
            {contextHolder}
        </div>
    );
});

export default EmployeeList;
