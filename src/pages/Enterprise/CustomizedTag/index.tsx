import { message, Modal, Table } from 'antd';
import classNames from 'classnames';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useRef, useState } from 'react';
import EditTags from './components/EditTags';
import styles from './index.less';
import CustomizedTagStore from './store/CustomizedTagStore';

const CustomizedTag = observer(() => {
    const store = useLocalObservable(() => new CustomizedTagStore());
    const { listLoading, pageData, addTagModalVisible } = store;
    const [tags, setTags] = useState([]);
    const tagRef = useRef(null); // 表格ref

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
            title: '标签名',
            dataIndex: 'name',
            ellipsis: true,
            width: 200,
            render: (text: any, record: any, index: number) => {
                return text || '-';
            },
        },
        {
            title: '标签值',
            dataIndex: 'tagValues',
            ellipsis: true,
            width: 100,
            render: (text: any, record: any) => {
                return record.tagValues.map(
                    (item: { id: number; tagValue: string }, index: number) => (
                        <span key={item.id}>
                            {item.tagValue}
                            {index === record.tagValues?.length - 1 ? '' : '、'}
                        </span>
                    ),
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
                    <>
                        <span
                            className={styles.distribute}
                            onClick={() => {
                                setTags(record.tagValues);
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

    const handleAddTag = async () => {
        const tagArr = tagRef?.current?.getTags();
        const params = {
            tagId: 1,
            tagValues: tagArr,
        };
        const { code } = await store.saveTagData(params);
        if (code === 0) {
            message.success('保存成功');
            store.setParams({ addTagModalVisible: false });
            store.fetchListData({});
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.body}>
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
            <Modal
                className={classNames('base-modal', styles.modal)}
                // wrapClassName={styles.container}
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
                <EditTags ref={tagRef} tags={tags}></EditTags>
            </Modal>
        </div>
    );
});

export default CustomizedTag;
