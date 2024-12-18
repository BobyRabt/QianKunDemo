import { Button, Form, Input, message, Tabs, Tree, TreeProps } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import styles from './index.less';
import RoleDetailStore from './store/RoleDetailStore';

const RoleDetail = observer((props) => {
    const { id } = props;
    const store = useLocalObservable(() => new RoleDetailStore());
    const { templatData, templateName, resourceIds } = store;
    const [form] = Form.useForm();
    const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        if (id) {
            store.fetchTemplateData({});
            store.fetchRoleDetail({ id });
        } else {
            store.fetchTemplateData({});
        }
    }, []);

    useEffect(() => {
        setCheckedKeys(resourceIds);
    }, [resourceIds]);

    useEffect(() => {
        form.setFieldValue('templateName', templateName);
    }, [templateName]);

    const onCheck: TreeProps['onCheck'] = (checkedKeysValue) => {
        console.log('onCheck', checkedKeysValue);
        setCheckedKeys(checkedKeysValue as React.Key[]);
    };

    const onSelect: TreeProps['onSelect'] = (selectedKeysValue, info) => {
        console.log('onSelect', info);
        setSelectedKeys(selectedKeysValue);
    };

    const renderTree = (treeData) => {
        return (
            <Tree
                checkable
                defaultExpandAll
                onCheck={onCheck}
                checkedKeys={checkedKeys}
                onSelect={onSelect}
                selectedKeys={selectedKeys}
                treeData={treeData}
                fieldNames={{ title: 'name', key: 'id' }}
            />
        );
    };

    const handleSaveTemplate = () => {
        form.validateFields().then((res) => {
            const params = {
                templateName: res.templateName,
                resourceIds: checkedKeys,
            };
            if (id) {
                params.id = id;
            }
            store.saveTemplateData(params);
            message.success('保存成功');
            (window as any).closeTab('RoleDetail');
        });
    };

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <Form form={form}>
                    <Form.Item
                        label='角色名称'
                        name='templateName'
                        rules={[{ required: true, message: '请填写角色名称' }]}
                    >
                        <Input
                            autoComplete='off'
                            style={{ width: 270, height: 26 }}
                            placeholder='请输入'
                        ></Input>
                    </Form.Item>
                    <div className={styles.tabContainer}>
                        <Tabs
                            tabPosition='left'
                            items={templatData?.map((item) => {
                                return {
                                    label: item.name,
                                    key: item.id,
                                    children: item.children ? renderTree(item.children) : null,
                                };
                            })}
                        />
                    </div>
                </Form>
            </div>
            <div className={styles.footer}>
                <Button type='primary' onClick={handleSaveTemplate}>
                    保存并关闭
                </Button>
            </div>
        </div>
    );
});

export default RoleDetail;
