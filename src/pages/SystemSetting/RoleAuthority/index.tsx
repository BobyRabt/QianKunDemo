import { Button, message, Modal, Table } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import RoleAuthorityStore from './store/RoleAuthorityStore';

const RoleAuthority = observer(() => {
    const store = useLocalObservable(() => new RoleAuthorityStore());
    const { listLoading, pageData } = store;
    const [modal, contextHolder] = Modal.useModal();

    useEffect(() => {
        store.fetchListData();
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
            title: '角色名称',
            dataIndex: 'templateName',
            ellipsis: true,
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
                                (window as any).openTab('RoleDetail', {
                                    id: record.id,
                                });
                            }}
                        >
                            编辑
                        </span>
                        <span
                            className={styles.distribute}
                            onClick={() => {
                                modal.confirm({
                                    title: '是否确认删除该角色',
                                    content: '',
                                    centered: true,
                                    okText: '确认',
                                    cancelText: '取消',
                                    async onOk() {
                                        const { code, message: msg } = await store.deleteRoleById({
                                            id: record.id,
                                        });
                                        if (code === 0) {
                                            store.fetchListData();
                                            message.success('删除成功！');
                                        } else {
                                            message.error(msg);
                                        }
                                    },
                                    onCancel() {},
                                });
                            }}
                        >
                            删除
                        </span>
                    </>
                );
            },
        },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.body}>
                <div className={styles.optBtnWrapper}>
                    <Button
                        type='primary'
                        className={styles.createBtn}
                        onClick={() => {
                            (window as any).openTab('RoleDetail', {});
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
                        pagination={false}
                    />
                </div>
            </div>
            {contextHolder}
        </div>
    );
});

export default RoleAuthority;
