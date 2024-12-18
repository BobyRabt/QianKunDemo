import { Button, Checkbox, Form, Input, Tabs, Tree, TreeProps } from 'antd';
import { observer, useLocalObservable } from 'mobx-react-lite';
import { useEffect, useState } from 'react';
import styles from './index.less';
import RoleDetailStore from './store/RoleDetailStore';

interface FetchParam {
    id?: string;
}

const RoleDetail: React.FC = observer((props) => {
    const { id } = props;
    const store = useLocalObservable(() => new RoleDetailStore());
    const { templatData } = store;
    const [form] = Form.useForm();
    const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);

    useEffect(() => {
        const param: FetchParam = {};
        if (id) {
            param.id = id;
            store.fetchRoleDetail(param);
        }
        store.fetchTemplateData(param);
    }, []);

    const renderCheckGroup = (items: any[]) => {
        return (
            <Checkbox.Group
                // className={styles.checkGroup}
                options={items?.map((child: { name: any; id: any }) => ({
                    label: child.name,
                    value: child.id,
                }))}
            />
        );
    };

    const renderTitle = (item: { code: string; id: number; name: string }) => {
        return (
            <p>
                <Checkbox
                    key={item.id}
                    indeterminate
                    onChange={handleSelectAll}
                    className={styles.title}
                >
                    {item.name}
                </Checkbox>
            </p>
        );
    };

    const renderChildren = (seconds: any[]) => {
        if (seconds[0]?.children) {
            return (
                <div>
                    {seconds.map(
                        (third: { code: string; id: number; children: any; name: string }) => {
                            return (
                                <div className={styles.subMenuItem} key={third.id}>
                                    {renderTitle(third)}
                                    {renderChildren(third.children)}
                                </div>
                            );
                        },
                    )}
                </div>
            );
        } else {
            return renderCheckGroup(seconds);
        }
    };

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
            store.saveTemplateData(params);
            // (window as any).closeTab('RoleDetail')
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
