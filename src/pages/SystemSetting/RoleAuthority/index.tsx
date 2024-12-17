import { Button, Table } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect } from 'react';
import styles from './index.less';
import RoleAuthorityStore from './store/RoleAuthorityStore';

const RoleAuthority = observer(() => {
    const store = useLocalObservable(() => new RoleAuthorityStore());
    const { listLoading, pageData } = store;

    useEffect(() => {
        store.fetchListData({});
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
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '用户数',
            dataIndex: '',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            width: 90,
            render: (text: number, record: any, index: number) => {
                return (
                    <>
                        <span className={styles.distribute} onClick={() => {}}>
                            编辑
                        </span>
                        <span className={styles.distribute} onClick={() => {}}>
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
                    />
                </div>
            </div>
        </div>
    );
});

export default RoleAuthority;
